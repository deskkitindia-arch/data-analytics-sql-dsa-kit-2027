<div align="center">

# Data Analytics, SQL & DSA Placement Starter Kit (2027 — India)

**100% synthetic Indian e-commerce CSV dataset, 5 runnable SQLite interview drills, dark-mode Excel/Google Sheets formulas, A/B testing SRM diagnostics, and a 14-pattern DSA spaced-repetition system — built for 2027 freshers (B.Tech, B.Com, BBA, MBA & career switchers).**

[![Free Data Analytics Starter](https://img.shields.io/badge/FREE_%E2%82%B90-Data_Analytics_Sandbox-10B981?style=for-the-badge)](https://topmate.io/deskkitindia/2446807)
[![Free DSA Starter](https://img.shields.io/badge/FREE_%E2%82%B90-25_DSA_Patterns_Starter-2563EB?style=for-the-badge)](https://topmate.io/deskkitindia/2454293)
[![Excel & Google Sheets](https://img.shields.io/badge/Works_In-Excel_%26_Google_Sheets-0F766E?style=for-the-badge)](#)
[![SQLite Ready](https://img.shields.io/badge/SQL-SQLite_3_Verified-F59E0B?style=for-the-badge)](#-run-all-5-sql-interview-drills-in-10-seconds)

</div>

---

## Why This Repo Exists

Most fresher **Data Analyst**, **Business Analyst**, and **SDE** prep breaks down in two places:
1. **Textbook clean CSVs & static screenshots** instead of real messy Indian data (city typos, mixed `₹`/`Rs.` currency strings, duplicate orders, COD return leaks, and Sample Ratio Mismatch traps).
2. **Solving 200+ random LeetCode questions** without pattern grouping or spaced-repetition review dates.

This repository gives you **immediately runnable free practice files** right here on GitHub — plus direct links to our **FREE `₹0` Excel & Google Sheets Starter Kits** so you can build recruiter-ready workbooks with zero Power BI lock-in and zero macros.

---

## 1. Run All 5 SQL Interview Drills in 10 Seconds

This repo includes a **100-row synthetic Indian quick-commerce dataset** (`datasets/starter_kirankart_100.csv`) and **5 verified SQLite / ANSI-SQL interview drills** (`sql/starter_sqlite_5_drills.sql`).

### Option A — Run instantly with Python 3 (Zero dependencies!)
```bash
git clone https://github.com/deskkitindia-arch/data-analytics-sql-dsa-kit-2027.git
cd data-analytics-sql-dsa-kit-2027
python scripts/run_sql_drills.py
```

### Option B — Run directly in SQLite CLI or DB Browser for SQLite
1. Open **DB Browser for SQLite** → *File → Import → Table from CSV* → select `datasets/starter_kirankart_100.csv` → name table `kirankart_orders`.
2. Execute the 5 queries inside [`sql/starter_sqlite_5_drills.sql`](sql/starter_sqlite_5_drills.sql).

### What the 5 Free SQL Drills Test
| Drill | Difficulty | Interview Concept | Business Diagnostic |
|---|---|---|---|
| **S-01** | Easy | Filtering & Aggregation | Delivered orders (`90`), Net Revenue (`₹57,779.01`), AOV (`₹641.99`) excluding Cancelled/Returned |
| **S-02** | Easy | `GROUP BY`, `ORDER BY`, `LIMIT` | Top 5 Indian cities by delivered net revenue (`Bengaluru #1`) |
| **S-03** | Easy | Derived Margin + `NULLIF` Guard | Category-level Contribution Profit (`Gross - COGS - Delivery`) & Margin % (`Personal Care 48.0%`) |
| **S-04** | Easy | Conditional Aggregation (`CASE WHEN`) | Payment Risk Audit — COD Return/Cancel leak (`15.4%`) vs UPI |
| **S-05** | Medium | SLA Bucketing & Rating Cliff | Delivery time buckets (`<=15m` → `36+m`) vs customer rating (`4.83★` drop) & failure rate |

<p align="center">
  <img src="assets/04_sql_execution_order.png" alt="SQL Query Execution Order Cheat Sheet" width="680"/>
</p>

---

## 2. Dark-Mode Excel & Google Sheets Architecture (Zero Power BI, Zero `_xlfn.`)

Every dashboard in our kits uses **100% universal cross-platform formulas** (`SUMIFS` wildcard slicers, `TRIM/PROPER/SUBSTITUTE` dirty CSV QA, `COUNTIF` duplicate detection, `CHIDIST` SRM chi-square checks) so your portfolio runs identically in **Microsoft Excel 2016–365** and **free Google Sheets**.

<p align="center">
  <img src="assets/01_google_sheets_dashboard.png" alt="Dark-Mode Google Sheets Quick-Commerce P&L Dashboard" width="760"/>
</p>

### Automated Messy CSV Cleaning Pipeline (Zero Macros)
```excel
/* Parse mixed "₹1,824.39" / "Rs. 763.30" strings */
=IFERROR(VALUE(TRIM(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(D2,"₹",""),"Rs.",""),",",""))), 0)

/* Keep first occurrence, auto-flag duplicates without deleting raw rows */
=IF(COUNTIF($A$2:A2, A2)>1, "DUP", "UNIQUE")
```

<p align="center">
  <img src="assets/02_auto_data_cleaning_qa.png" alt="Automated Messy CSV Data Cleaning QA Tab" width="760"/>
</p>

---

## 3. A/B Testing Interview Trap: Simpson's Paradox + Segment SRM (`=CHIDIST`)

90% of freshers check only the pooled conversion rate (and say *"Kill it"*), while the next 9% slice by device, spot Simpson's Paradox, and say *"Ship it"* — **both answers fail** when an 80/20 staged rollout hides behind a 50/50 aggregate split (`Aggregate SRM χ² = 0.00` vs `Segment SRM χ² = 3,600 FAIL`)!

<p align="center">
  <img src="assets/03_simpsons_paradox_srm.png" alt="Sample Ratio Mismatch and Simpson's Paradox X-Ray" width="760"/>
</p>

**Rule:** Always run `=CHIDIST(chi_sq, 1)` both overall **and** per key stratum (Device / OS / Geo). If `p < 0.001`, invalidate and fix randomization before making any ship/kill call.

---

## 4. 14 Core DSA Patterns + Auto Spaced Repetition (`+3d / +7d / +21d`)

Read the full breakdown, pattern trigger matrix, and OA input-constraint Big-O table in [`dsa/DSA_14_PATTERNS_GUIDE.md`](dsa/DSA_14_PATTERNS_GUIDE.md).

```excel
=IF(OR(F5="Solved",F5="Revising",F5="Mastered"),IF(G5="","",IF(H5<=2,G5+3,IF(H5=3,G5+7,G5+21))),"")
```

---

## Download the Interactive Excel & Google Sheets Kits

Start with either **FREE `₹0` Starter Kit** first (no credit card, instant download + Google Sheets `"Use Template"` link):

| Kit | Free Starter (`₹0`) | Complete Full Pack |
|---|---|---|
| **Data Analytics & SQL Kit 2027** | **[Download FREE Starter (₹0)](https://topmate.io/deskkitindia/2446807)**<br>5-tab `.xlsx` + Google Sheets + 100-row CSV + 5 SQLite drills + 4-pg PDF | **[Unlock Full 13-Tab Kit (₹99 intro, reg ₹149)](https://topmate.io/deskkitindia/2446813)**<br>3 Dashboards (QuickCommerce P&L, 12×12 SaaS Cohorts, A/B Z-Test & SRM), 6 Indian CSVs, 30 SQLite drills, 50 Formulas, RFM/OLS Forecast + 12-pg PDF |
| **Coding & 120 DSA Patterns Kit 2027** | **[Download FREE Starter (₹0)](https://topmate.io/deskkitindia/2454293)**<br>4-tab `.xlsx` + Google Sheets (Top 25 Patterns, 10 CS Core, Mini Job Tracker) + 3-pg Big-O PDF | **[Unlock Full 7-Tab Kit (₹149)](https://topmate.io/deskkitindia/2444879)**<br>120 DSA Patterns (`+3/+7/+21d` auto review), Live Dashboard, 100-Row Job CRM (`+7d` alerts), 40 CS Core, XYZ Resume Builder + 4-pg PDF |

---

## Connect with DeskKit India

- **All Kits & Storefront:** [topmate.io/deskkitindia](https://topmate.io/deskkitindia)
- **YouTube Shorts (15s SQL/Excel/DSA Breakdowns):** [youtube.com/@deskkitindia](https://www.youtube.com/@deskkitindia)
- **Instagram & Threads:** [@deskkitindia](https://www.instagram.com/deskkitindia/) · [threads.com/@deskkitindia](https://www.threads.com/@deskkitindia)
- **X (Twitter):** [@DeskkitIndia](https://x.com/DeskkitIndia)
- **Pinterest Cheat Sheets:** [in.pinterest.com/deskkitindia](https://in.pinterest.com/deskkitindia/)

> *All datasets in this repository (`KiranKart`, `VayuCloud`, `DeccanPulse`) are 100% synthetic educational datasets built for interview and portfolio practice.*
