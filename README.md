<div align="center">

# Data Analytics, SQL & DSA Placement Starter Kit (2027 — India)

**100% synthetic Indian e-commerce CSV dataset, 5 runnable SQLite interview drills, executive Excel/Google Sheets formulas (Botanical Quiet-Luxury design), A/B testing SRM diagnostics, and a 14-pattern DSA spaced-repetition system — built for 2027 freshers (B.Tech, B.Com, BBA, MBA & career switchers).**

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](LICENSE)
[![Live Interactive Lab](https://img.shields.io/badge/60s_Check_%2B_Live_SQL_Lab-Zero_Signup-2563EB?style=for-the-badge)](https://deskkitindia-arch.github.io/data-analytics-sql-dsa-kit-2027/)
[![Live Google Sheets Demo](https://img.shields.io/badge/Try_Live_Sample-Google_Sheets_(No_Signup)-14362B?style=for-the-badge)](https://docs.google.com/spreadsheets/d/16tr7azlgiKoS3eK6VMTGNZSOnmacpp8CMDAdMb8I4xc/edit?usp=sharing)
[![SQLite Ready](https://img.shields.io/badge/SQL-SQLite_3_Verified-F59E0B?style=for-the-badge)](#-run-all-5-sql-interview-drills-in-10-seconds)

</div>

---

## Why This Repo Exists

Most fresher **Data Analyst**, **Business Analyst**, and **SDE** prep breaks down in two places:
1. **Textbook clean CSVs & static screenshots** instead of real messy Indian data (city typos, mixed `₹`/`Rs.` currency strings, duplicate orders, COD return leaks, and Sample Ratio Mismatch traps).
2. **Solving 200+ random LeetCode questions** without pattern grouping or spaced-repetition review dates.

This open-source repository gives you **immediately runnable practice files** with zero sign-up: a 100-row synthetic Indian quick-commerce CSV, 5 verified SQLite interview queries, a zero-dependency Python SQL runner, cross-platform messy CSV cleaning formulas, an A/B testing SRM diagnostic breakdown, and a 14-pattern DSA guide.

---

## 1. Try the Zero-Login Interactive Browser Lab & 1-Click Colab Notebooks

Practice immediately in your browser with **zero installs and zero signup**:

- **60-Second 2027 Data Analyst Reality Check + Shareable Score Card:** [Open Interactive Lab](https://deskkitindia-arch.github.io/data-analytics-sql-dsa-kit-2027/)
- **Live In-Browser SQLite 3 Lab (5 Auto-Graded KiranKart Drills):** [Open SQL Lab (`#sql`)](https://deskkitindia-arch.github.io/data-analytics-sql-dsa-kit-2027/#sql)
- **Interactive A/B SRM (χ²) & Simpson's Paradox Simulator:** [Open SRM Lab (`#srm`)](https://deskkitindia-arch.github.io/data-analytics-sql-dsa-kit-2027/#srm)
- **Google-XYZ Resume Bullet Grader & 4-Phase DSA Roadmap:** [XYZ Grader (`#xyz`)](https://deskkitindia-arch.github.io/data-analytics-sql-dsa-kit-2027/#xyz) · [14 DSA Roadmap (`#dsa`)](https://deskkitindia-arch.github.io/data-analytics-sql-dsa-kit-2027/#dsa)

### Run All 3 Case Studies in 1 Click on Google Colab
| Case Study Notebook | Concepts Covered | Launch |
|---|---|---|
| **01. KiranKart Quick-Commerce P&L & SLA** | SQLite 5 drills, Contribution Margin %, COD vs UPI RTO, SLA rating cliff | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/deskkitindia-arch/data-analytics-sql-dsa-kit-2027/blob/main/notebooks/01_KiranKart_QuickCommerce_SQLite_EDA.ipynb) |
| **02. VayuCloud B2B SaaS Cohort & NRR** | Logo Retention heatmap, Net Revenue Retention (>100% NRR), Monthly MRR | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/deskkitindia-arch/data-analytics-sql-dsa-kit-2027/blob/main/notebooks/02_VayuCloud_SaaS_Cohort_Churn_NRR.ipynb) |
| **03. DeccanPulse A/B Test SRM & Paradox** | `scipy.stats.chisquare` Aggregate vs Segment SRM, Fleiss MDE curve, Simpson's Paradox | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/deskkitindia-arch/data-analytics-sql-dsa-kit-2027/blob/main/notebooks/03_DeccanPulse_AB_Test_SRM_Simpsons_Paradox.ipynb) |

---

## 2. Run All 5 SQL Interview Drills Locally in 10 Seconds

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

## 2. Universal Excel & Google Sheets Architecture (Zero Macros, Zero `_xlfn.`)

Every dashboard in our kits uses **100% universal cross-platform formulas** (`SUMIFS` wildcard slicers, `TRIM/PROPER/SUBSTITUTE` dirty CSV QA, `COUNTIF` duplicate detection, `CHIDIST` SRM chi-square checks) so your portfolio runs identically in **Microsoft Excel 2016–365** and **free Google Sheets**.

<p align="center">
  <a href="https://docs.google.com/spreadsheets/d/16tr7azlgiKoS3eK6VMTGNZSOnmacpp8CMDAdMb8I4xc/edit?usp=sharing">
    <img src="assets/01_google_sheets_dashboard.png" alt="KiranKart Quick-Commerce P&L & SLA Executive Dashboard in Excel and Google Sheets" width="780"/>
  </a>
</p>

> **Try it live right now (zero signup, 1-click Google Sheets preview):** [Open the interactive 5-tab Botanical Quiet-Luxury starter dashboard (`683` live formulas)](https://docs.google.com/spreadsheets/d/16tr7azlgiKoS3eK6VMTGNZSOnmacpp8CMDAdMb8I4xc/edit?usp=sharing) or watch the [5-minute end-to-end walkthrough on YouTube](https://youtu.be/kt0NBUKobys).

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

## Optional Companion Workbooks & Interview PDFs

Everything in this repository (the 100-row CSV, 5 runnable SQLite queries, Python runner, cleaning formulas, and 14-pattern DSA guide) is **100% open-source and MIT-licensed right here on GitHub**.

If you also want the pre-built interactive spreadsheets and formatted mobile-ready interview PDFs (not stored in this repo):

| Resource | What's Exclusively Inside | Access |
|---|---|---|
| **Live 5-Tab Google Sheets Sample (Zero Signup)** | Instant interactive browser copy of `Dash_Starter`, `Mini_Cleaning_Lab`, `Mini_AB_SRM_Check` & 15 auto-grading formulas (`683` live formulas) | [Open Live Sheet (Free)](https://docs.google.com/spreadsheets/d/16tr7azlgiKoS3eK6VMTGNZSOnmacpp8CMDAdMb8I4xc/edit?usp=sharing) |
| **FREE Data Analyst Interview & Portfolio Pack (`₹0`)** | Downloadable `.xlsx` + 5 SQLite drills + **instant-open 4-page Interview & XYZ Resume Bullets PDF** | [Free Pack (`₹0`)](https://topmate.io/deskkitindia/2446807) |
| **Full 2027 Data Analyst Portfolio & 30-SQL Kit (`₹99`, `₹0` buyer fee)** | **3 Resume-Ready Indian Case Studies** (QuickCommerce P&L, B2B SaaS `12×12` Cohort + MRR Waterfall, Growth Attribution + Z-Test/MDE), 6 synthetic Indian CSVs, **30 verified SQLite interview queries**, 50 formulas, RFM + OLS forecast + **12-page Playbook PDF (with Weak-vs-Strong XYZ Resume Bullets)** | [Full 3-Project Kit (`₹99`)](https://topmate.io/deskkitindia/2446813) |
| **DSA 14-Pattern Spaced-Repetition Tracker (`₹0` / `₹149`)** | Auto `+3/+7/+21d` revision tracker, CS Core checklist & Job CRM in Excel & Google Sheets | [Free (`₹0`)](https://topmate.io/deskkitindia/2454293) · [Full (`₹149`)](https://topmate.io/deskkitindia/2444879) |

---

## Channels & Walkthroughs

- **5-Min End-to-End Video Walkthrough (Excel Cleaning + Live Dashboard + 5 SQLite Drills + XYZ Resume):** [Watch on YouTube](https://youtu.be/kt0NBUKobys)
- **YouTube (`@deskkitindia` — Excel, SQL & Portfolio Walkthroughs):** [youtube.com/@deskkitindia](https://www.youtube.com/@deskkitindia)
- **Instagram & Threads:** [@deskkitindia](https://www.instagram.com/deskkitindia/) · [threads.com/@deskkitindia](https://www.threads.com/@deskkitindia)
- **X (Twitter):** [@DeskkitIndia](https://x.com/DeskkitIndia)
- **Pinterest Cheat Sheets:** [in.pinterest.com/deskkitindia](https://in.pinterest.com/deskkitindia/)
- **Storefront:** [topmate.io/deskkitindia](https://topmate.io/deskkitindia)

> *All datasets in this repository (`KiranKart`, `VayuCloud`, `DeccanPulse`) are 100% synthetic educational datasets built for interview and portfolio practice.*
