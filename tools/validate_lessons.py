#!/usr/bin/env python3
"""Validate lesson frontmatter and minimum instructional structure."""
import re, sys
from datetime import date
from pathlib import Path
import yaml
root=Path(__file__).resolve().parents[1]
errors=[]; count=0
for path in sorted((root/"docs/modules").glob("**/lesson-*.md")):
 count+=1; raw=path.read_text(encoding="utf-8")
 match=re.match(r"^---\s*\n(.*?)\n---\s*\n",raw,re.S)
 if not match: errors.append(f"{path}: missing frontmatter"); continue
 try: meta=yaml.safe_load(match.group(1)) or {}
 except yaml.YAMLError as exc: errors.append(f"{path}: invalid YAML {exc}"); continue
 required=["id","title","module","track","level","estimated_minutes","prerequisites","outcomes","verified_on","sources","preview_features","licence_required"]
 missing=[k for k in required if k not in meta]
 if missing: errors.append(f"{path}: missing {missing}")
 if not 3<=len(meta.get("outcomes",[]))<=5: errors.append(f"{path}: expected 3-5 outcomes")
 if not meta.get("sources"): errors.append(f"{path}: missing sources")
 try:
  age=(date.today()-date.fromisoformat(str(meta.get("verified_on")))).days
  if age>180: errors.append(f"{path}: verification older than 180 days")
 except ValueError: errors.append(f"{path}: invalid verified_on")
 body=raw[match.end():]
 for term in ["Why it matters","Guided","Practice task"]:
  if term.lower() not in body.lower(): errors.append(f"{path}: missing section {term}")
 if "mermaid" not in body: errors.append(f"{path}: missing diagram")
 if re.search(r"—|–",raw): errors.append(f"{path}: em/en dash prohibited")
print(f"Validated {count} lessons")
if errors:
 print("\n".join("ERROR: "+e for e in errors)); sys.exit(1)
print("Lesson checks passed")
