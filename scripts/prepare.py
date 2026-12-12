#!/usr/bin/env python3
"""Read the GENESIS Word records and write src/generated/records.json."""

from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path
import zipfile
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parents[1] / "src" / "generated" / "records.json"
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"

DIGIT = {
    "ZERO": "0",
    "ONE": "1",
    "TWO": "2",
    "THREE": "3",
    "FOUR": "4",
    "FIVE": "5",
    "SIX": "6",
    "SEVEN": "7",
    "EIGHT": "8",
    "NINE": "9",
}


def fold_char(ch: str) -> str:
    name = unicodedata.name(ch, "")
    if name.startswith("MATHEMATICAL ") and name.split()[-1] in DIGIT:
        return DIGIT[name.split()[-1]]
    if name.startswith("MATHEMATICAL "):
        token = name.split()[-1]
        if len(token) == 1 and token.isalpha():
            return token
    return ch


def clean(value: str) -> str:
    value = "".join(fold_char(ch) for ch in value)
    value = value.replace("\u00a0", " ").replace("\u200b", "")
    value = re.sub(r"[ \t]+", " ", value)
    return value.strip()


def paragraphs(cell: ET.Element) -> list[str]:
    lines: list[str] = []
    for para in cell.findall(W + "p"):
        text = "".join(node.text or "" for node in para.iter(W + "t"))
        text = clean(text)
        if text:
            lines.append(text)
    return lines


def tables(path: Path) -> list[list[list[str]]]:
    with zipfile.ZipFile(path) as archive:
        root = ET.fromstring(archive.read("word/document.xml"))
    parsed: list[list[list[str]]] = []
    for table in root.iter(W + "tbl"):
        rows: list[list[str]] = []
        for row in table.findall(W + "tr"):
            cells = []
            for cell in row.findall(W + "tc"):
                cells.append(paragraphs(cell))
            rows.append(["\n".join(lines) for lines in cells])
        parsed.append(rows)
    return parsed


def split_lines(value: str) -> list[str]:
    return [clean(part) for part in value.split("\n") if clean(part)]


def join_people(value: str) -> str:
    return ", ".join(split_lines(value))


def join_text(value: str) -> str:
    return clean(" ".join(split_lines(value)))


def is_header(cell: str) -> bool:
    probe = cell.lower()
    return probe.startswith(
        (
            "name of student",
            "name of client",
            "implementers",
            "title",
            "name of funding",
        )
    )


def money(value: str) -> float:
    digits = re.sub(r"[^0-9.]", "", value)
    return float(digits) if digits else 0.0


def studies() -> list[dict]:
    path = ROOT / "List of Studies Conducted" / "LIST OF STUDIES CONDUCTED.docx"
    levels = ["high-school", "college", "professional"]
    records = []
    for level, table in zip(levels, tables(path)):
        for row in table:
            if len(row) < 3 or is_header(row[0]):
                continue
            students, school, title = (join_people(row[0]), join_text(row[1]), join_text(row[2]))
            if not (students or school or title):
                continue
            records.append(
                {
                    "level": level,
                    "students": students,
                    "school": school,
                    "title": title,
                }
            )
    return records


def grants() -> list[dict]:
    path = ROOT / "Grants" / "RESEARCH GRANTS.docx"
    tiers = ["professional", "undergraduate"]
    records = []
    for tier, table in zip(tiers, tables(path)):
        for row in table:
            if len(row) < 5 or is_header(row[0]):
                continue
            people, funders, amount, title, about = row[:5]
            if not clean(title):
                continue
            records.append(
                {
                    "tier": tier,
                    "implementers": split_lines(people),
                    "funders": split_lines(funders),
                    "amount": money(amount),
                    "title": clean(title),
                    "about": clean(about.replace("\n", " ")),
                }
            )
    return records


def publications() -> list[dict]:
    path = ROOT / "Publications" / "PUBLICATIONS.docx"
    records = []
    for table in tables(path):
        for row in table:
            if len(row) < 3 or is_header(row[0]):
                continue
            title, journal, url = (clean(row[0]), clean(row[1]), clean(row[2]))
            if not title:
                continue
            records.append({"title": title, "journal": journal, "url": url})
    return records


def testimonials() -> list[dict]:
    path = ROOT / "Testimonials" / "TESTIMONIALS.docx"
    records = []
    for table in tables(path):
        for row in table:
            if len(row) < 4 or is_header(row[0]):
                continue
            students, school, title, url = (
                join_people(row[0]),
                join_text(row[1]),
                join_text(row[2]),
                join_text(row[3]),
            )
            if not (students or title):
                continue
            records.append(
                {
                    "students": students,
                    "school": school,
                    "title": title,
                    "url": url,
                }
            )
    return records


def main() -> None:
    payload = {
        "studies": studies(),
        "grants": grants(),
        "publications": publications(),
        "testimonials": testimonials(),
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(
        f"Wrote {OUT.relative_to(ROOT)} "
        f"studies={len(payload['studies'])} "
        f"grants={len(payload['grants'])} "
        f"publications={len(payload['publications'])} "
        f"testimonials={len(payload['testimonials'])}"
    )


if __name__ == "__main__":
    main()
