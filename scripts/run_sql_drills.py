"""Run all 5 verified DeskKit India SQLite starter drills against starter_kirankart_100.csv.

Zero external dependencies (Python 3 standard library only: csv + sqlite3).
Usage:
    python scripts/run_sql_drills.py
"""

from __future__ import annotations

import csv
import re
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSV_PATH = ROOT / "datasets" / "starter_kirankart_100.csv"
SQL_PATH = ROOT / "sql" / "starter_sqlite_5_drills.sql"


def format_table(headers: list[str], rows: list[tuple]) -> str:
    str_rows = [[str(v) for v in r] for r in rows]
    widths = [
        max(len(h), *(len(r[i]) for r in str_rows)) if str_rows else len(h)
        for i, h in enumerate(headers)
    ]
    sep = "+-" + "-+-".join("-" * w for w in widths) + "-+"
    head = "| " + " | ".join(h.ljust(w) for h, w in zip(headers, widths)) + " |"
    lines = [sep, head, sep]
    for r in str_rows:
        lines.append("| " + " | ".join(val.ljust(w) for val, w in zip(r, widths)) + " |")
    lines.append(sep)
    return "\n".join(lines)


def main() -> None:
    sql_text = SQL_PATH.read_text(encoding="utf-8")

    conn = sqlite3.connect(":memory:")
    cur = conn.cursor()

    # Create schema directly from starter_sqlite_5_drills.sql
    create_match = re.search(r"(DROP TABLE IF EXISTS kirankart_orders;.*?CREATE TABLE kirankart_orders\s*\(.*?\);)", sql_text, re.S)
    if not create_match:
        raise RuntimeError("Could not find CREATE TABLE kirankart_orders in SQL file.")
    cur.executescript(create_match.group(1))

    # Load 100 synthetic rows from CSV
    with CSV_PATH.open(encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        cols = reader.fieldnames or []
        placeholders = ", ".join("?" for _ in cols)
        rows = [tuple(r[c] for c in cols) for r in reader]
        cur.executemany(f"INSERT INTO kirankart_orders ({', '.join(cols)}) VALUES ({placeholders})", rows)
    conn.commit()
    print(f"Loaded {len(rows)} rows into in-memory SQLite table 'kirankart_orders'.\n")

    # Extract and execute each SELECT drill cleanly
    drill_blocks = re.findall(r"(-- \[S-\d+.*?)(?=\n-- \[S-|\n-- ={10,}\n-- Want all 30|\Z)", sql_text, re.S)
    if len(drill_blocks) != 5:
        raise RuntimeError(f"Expected 5 SQL drills, found {len(drill_blocks)}")

    for idx, block in enumerate(drill_blocks, start=1):
        title_line = block.splitlines()[0].lstrip("- ").strip()
        select_match = re.search(r"(SELECT\b.*?;)", block, re.S | re.I)
        if not select_match:
            raise RuntimeError(f"No SELECT statement found in drill {idx}")
        query = select_match.group(1)
        cur.execute(query)
        headers = [d[0] for d in cur.description]
        res = cur.fetchall()
        print(f"Drill {idx}: {title_line}")
        print(format_table(headers, res))
        print()

    print("All 5 starter SQL drills executed successfully (0 errors).")
    print("Free Excel + Google Sheets Analytics Sandbox (₹0): https://topmate.io/deskkitindia/2446807")


if __name__ == "__main__":
    main()
