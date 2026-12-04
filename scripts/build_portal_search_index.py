"""Build a local full-text index for the static learner portal."""

from __future__ import annotations

import json
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "website" / "course.json"
OUTPUT = ROOT / "website" / "search-index.json"


def manifest_paths(course: dict) -> list[str]:
    paths: list[str] = []
    seen: set[str] = set()
    for stage in course.get("stages", []):
        for module in stage.get("modules", []):
            path = module.get("path", "")
            if path and path not in seen:
                paths.append(path)
                seen.add(path)
    for item in [*course.get("resources", []), course.get("featured", {})]:
        path = item.get("path", "")
        if path and path not in seen:
            paths.append(path)
            seen.add(path)
    return paths


def plain_text(markdown: str) -> str:
    text = re.sub(r"\A---\s*\n.*?\n---\s*\n", " ", markdown, flags=re.DOTALL)
    text = re.sub(r"!\[([^\]]*)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"`{1,3}", " ", text)
    text = re.sub(r"^[#>*|\- ]+", " ", text, flags=re.MULTILINE)
    return re.sub(r"\s+", " ", text).strip()


def main() -> None:
    course = json.loads(MANIFEST.read_text(encoding="utf-8"))
    entries = []
    for path in manifest_paths(course):
        if not path.lower().endswith((".md", ".markdown")):
            continue
        source = ROOT / path
        if not source.is_file():
            raise FileNotFoundError(f"Course manifest path does not exist: {path}")
        entries.append({"path": path, "content": plain_text(source.read_text(encoding="utf-8"))})
    OUTPUT.write_text(json.dumps(entries, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Indexed {len(entries)} Markdown files into {OUTPUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
