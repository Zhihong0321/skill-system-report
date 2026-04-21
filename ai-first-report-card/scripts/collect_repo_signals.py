#!/usr/bin/env python3
"""Collect dependency-light repo evidence signals for AI-First Report Card scoring."""

from __future__ import annotations

import argparse
import json
import os
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

from report_card_common import AGENTS_MEMORY_FILES, detect_git_metadata, iso_datetime, utc_now

SKIP_DIR_NAMES = {
    ".git",
    ".hg",
    ".svn",
    "node_modules",
    ".venv",
    "venv",
    "dist",
    "build",
    "coverage",
    ".next",
    ".turbo",
    ".cache",
    ".pytest_cache",
}
CONTEXT_NOISE_TERMS = [
    "backup",
    "bak",
    "copy",
    "draft",
    "final-final",
    "legacy",
    "notes",
    "old",
    "scratch",
    "temp",
    "tmp",
    "wip",
]
TEXT_EXTENSIONS = {
    ".c",
    ".cc",
    ".cpp",
    ".cs",
    ".css",
    ".go",
    ".h",
    ".html",
    ".java",
    ".js",
    ".json",
    ".jsx",
    ".kt",
    ".md",
    ".mjs",
    ".py",
    ".rb",
    ".rs",
    ".scss",
    ".sh",
    ".sql",
    ".swift",
    ".toml",
    ".ts",
    ".tsx",
    ".txt",
    ".xml",
    ".yaml",
    ".yml",
}


def count_lines(path: Path) -> int:
    with path.open("rb") as handle:
        return sum(chunk.count(b"\n") for chunk in iter(lambda: handle.read(1024 * 256), b""))


def scan_agents_files(repo_root: Path) -> list[dict[str, object]]:
    entries: list[dict[str, object]] = []
    for relative_path in AGENTS_MEMORY_FILES:
        absolute_path = repo_root / relative_path
        lines = count_lines(absolute_path) if absolute_path.exists() else 0
        entries.append(
            {
                "path": relative_path,
                "present": absolute_path.exists(),
                "lines": lines,
                "last_modified": (
                    iso_datetime(datetime.fromtimestamp(absolute_path.stat().st_mtime, timezone.utc))
                    if absolute_path.exists()
                    else None
                ),
            }
        )
    return entries


def scan_repo(repo_root: Path, large_file_threshold: int) -> dict[str, object]:
    extension_counts: Counter[str] = Counter()
    file_count = 0
    directory_count = 0
    large_files: list[dict[str, object]] = []
    context_noise: list[dict[str, object]] = []

    for current_root, dirnames, filenames in os.walk(repo_root):
        current_root = Path(current_root)
        filtered_dirs = []
        for dirname in dirnames:
            if dirname in SKIP_DIR_NAMES:
                continue
            if str(current_root / dirname).startswith(str(repo_root / ".agents" / "report-cards")):
                continue
            filtered_dirs.append(dirname)
        dirnames[:] = filtered_dirs
        directory_count += len(dirnames)

        for filename in filenames:
            path = current_root / filename
            relative_path = path.relative_to(repo_root)
            file_count += 1
            extension_counts[path.suffix.lower()] += 1

            lower_name = str(relative_path).lower()
            for term in CONTEXT_NOISE_TERMS:
                if term in lower_name:
                    context_noise.append(
                        {
                            "path": str(relative_path),
                            "signal": term,
                            "reason": "Filename suggests stale, temporary, or confusing context.",
                        }
                    )
                    break

            if path.suffix.lower() in TEXT_EXTENSIONS:
                try:
                    line_count = count_lines(path)
                except OSError:
                    continue
                if line_count >= large_file_threshold:
                    large_files.append(
                        {
                            "path": str(relative_path),
                            "lines": line_count,
                            "size_bytes": path.stat().st_size,
                        }
                    )

    top_level_entries = sorted(entry.name for entry in repo_root.iterdir())
    large_files.sort(key=lambda item: int(item["lines"]), reverse=True)
    context_noise.sort(key=lambda item: str(item["path"]))

    return {
        "inventory": {
            "file_count": file_count,
            "directory_count": directory_count,
            "language_counts": [
                {"extension": extension or "[no extension]", "files": count}
                for extension, count in extension_counts.most_common(12)
            ],
            "top_level_entries": top_level_entries,
        },
        "large_files": large_files[:25],
        "context_noise": context_noise[:50],
    }


def detect_verification(repo_root: Path) -> dict[str, object]:
    discovered_files: list[dict[str, str]] = []
    suggested_commands: list[str] = []

    file_checks = [
        ("package.json", "node"),
        ("pytest.ini", "python"),
        ("pyproject.toml", "python"),
        ("tox.ini", "python"),
        ("noxfile.py", "python"),
        ("Makefile", "generic"),
        ("Cargo.toml", "rust"),
        ("go.mod", "go"),
    ]

    for filename, kind in file_checks:
        path = repo_root / filename
        if path.exists():
            discovered_files.append({"path": filename, "kind": kind})

    package_json = repo_root / "package.json"
    if package_json.exists():
        try:
            package_data = json.loads(package_json.read_text(encoding="utf-8"))
        except Exception:
            package_data = {}
        scripts = package_data.get("scripts", {}) if isinstance(package_data, dict) else {}
        if isinstance(scripts, dict):
            for name in ("test", "build", "lint", "typecheck", "check", "smoke"):
                if name in scripts:
                    suggested_commands.append(f"npm run {name}")

    if (repo_root / "pytest.ini").exists() or (repo_root / "pyproject.toml").exists():
        suggested_commands.append("pytest")
    if (repo_root / "Cargo.toml").exists():
        suggested_commands.extend(["cargo test", "cargo build"])
    if (repo_root / "go.mod").exists():
        suggested_commands.append("go test ./...")
    if (repo_root / "Makefile").exists():
        suggested_commands.extend(["make test", "make build"])

    unique_commands = []
    seen = set()
    for command in suggested_commands:
        if command not in seen:
            seen.add(command)
            unique_commands.append(command)

    return {
        "discovered_files": discovered_files,
        "suggested_commands": unique_commands,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", required=True, help="Path to the repository to inspect.")
    parser.add_argument(
        "--output",
        default=None,
        help="Optional path for writing the signal snapshot JSON. Defaults to stdout.",
    )
    parser.add_argument(
        "--large-file-threshold",
        type=int,
        default=300,
        help="Line threshold for large-file reporting.",
    )
    args = parser.parse_args()

    repo_root = Path(args.repo).resolve()
    if not repo_root.exists():
        raise SystemExit(f"Repository path does not exist: {repo_root}")

    branch, commit = detect_git_metadata(repo_root)
    repo_scan = scan_repo(repo_root, args.large_file_threshold)
    payload = {
        "generated_at": iso_datetime(utc_now()),
        "repo_root": str(repo_root),
        "branch": branch,
        "commit": commit,
        "agents_files": scan_agents_files(repo_root),
        "inventory": repo_scan["inventory"],
        "large_files": repo_scan["large_files"],
        "context_noise": repo_scan["context_noise"],
        "verification": detect_verification(repo_root),
    }

    serialized = json.dumps(payload, indent=2)
    if args.output:
        output_path = Path(args.output).resolve()
        output_path.parent.mkdir(parents=True, exist_ok=True)
        output_path.write_text(serialized + "\n", encoding="utf-8")
        print(f"Wrote repo signals: {output_path}")
    else:
        print(serialized)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
