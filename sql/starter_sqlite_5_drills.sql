-- ============================================================================
-- DeskKit India — Data Analytics FREE Starter (2027)
-- 5 Verified SQLite / ANSI-SQL Drills Matched 100% to starter_kirankart_100.csv
-- 100% Synthetic Educational Data (Zero real-company records)
-- ============================================================================
-- Quick CLI import (run from the folder containing starter_kirankart_100.csv
-- AFTER uncommenting the dot-commands below):
--   sqlite3 starter_analytics.db < starter_sqlite_5_drills.sql
-- Or open DB Browser for SQLite -> File -> Import -> Table from CSV
--   -> pick starter_kirankart_100.csv -> name table 'kirankart_orders'.
-- ============================================================================

DROP TABLE IF EXISTS kirankart_orders;
CREATE TABLE kirankart_orders (
    order_id          TEXT PRIMARY KEY,
    order_date        TEXT NOT NULL,
    month_key         TEXT NOT NULL,
    customer_id       TEXT NOT NULL,
    city              TEXT NOT NULL,
    city_tier         TEXT NOT NULL,
    channel           TEXT NOT NULL,
    payment_mode      TEXT NOT NULL,
    category          TEXT NOT NULL,
    sku_name          TEXT NOT NULL,
    units             INTEGER NOT NULL,
    mrp_inr           REAL NOT NULL,
    unit_price_inr    REAL NOT NULL,
    discount_pct      REAL NOT NULL,
    gross_rev_inr     REAL NOT NULL,
    cogs_inr          REAL NOT NULL,
    delivery_cost_inr REAL NOT NULL,
    order_status      TEXT NOT NULL,
    delivery_mins     INTEGER NOT NULL,
    customer_rating   REAL NOT NULL
);

-- Uncomment the dot-commands below when executing via the sqlite3 CLI:
-- .mode csv
-- .import --skip 1 starter_kirankart_100.csv kirankart_orders
-- .headers on
-- .mode column

-- ============================================================================
-- 5 STARTER SQL DRILLS (Verified on starter_kirankart_100.csv — 100 rows)
-- ============================================================================

-- [S-01 / SQL-01] (Easy | Filtering & Aggregation) Total delivered orders, net revenue (INR), and AOV across 2026.
-- Hint: Classic trap: exclude Cancelled and Returned rows via WHERE order_status = 'Delivered'.
-- Verified 100-row output: 1 row(s) | Top: delivered_orders=90, net_revenue_inr=57779.01, aov_inr=641.99
SELECT COUNT(*) AS delivered_orders,
       ROUND(SUM(gross_rev_inr), 2) AS net_revenue_inr,
       ROUND(AVG(gross_rev_inr), 2) AS aov_inr
FROM kirankart_orders
WHERE order_status = 'Delivered';

-- [S-02 / SQL-02] (Easy | GROUP BY & ORDER BY) Top 5 cities by delivered net revenue and order count.
-- Hint: Group by city after filtering Delivered, then sort descending with LIMIT 5.
-- Verified 100-row output: 5 row(s) | Top: city=Bengaluru, orders=18, net_rev_inr=12177.78
SELECT city, COUNT(*) AS orders,
       ROUND(SUM(gross_rev_inr), 2) AS net_rev_inr
FROM kirankart_orders
WHERE order_status = 'Delivered'
GROUP BY city
ORDER BY net_rev_inr DESC
LIMIT 5;

-- [S-03 / SQL-03] (Easy | Derived Profit Margin) Contribution profit and margin % per product category (delivered only).
-- Hint: Contribution = gross_rev_inr - cogs_inr - delivery_cost_inr. Guard denominator with NULLIF.
-- Verified 100-row output: 6 row(s) | Top: category=Personal Care, net_rev=13268.0, profit=6369.0, margin_pct=48.0
SELECT category,
       ROUND(SUM(gross_rev_inr), 0) AS net_rev,
       ROUND(SUM(gross_rev_inr - cogs_inr - delivery_cost_inr), 0) AS profit,
       ROUND(100.0 * SUM(gross_rev_inr - cogs_inr - delivery_cost_inr) / NULLIF(SUM(gross_rev_inr), 0), 1) AS margin_pct
FROM kirankart_orders
WHERE order_status = 'Delivered'
GROUP BY category
ORDER BY margin_pct DESC;

-- [S-04 / SQL-07] (Easy | Payment Risk Audit) Return + Cancel (non-delivery) rate % by payment_mode.
-- Hint: Watch COD vs UPI — classic Indian e-commerce RTO leak diagnostic.
-- Verified 100-row output: 4 row(s) | Top: payment_mode=COD, total_orders=13, failed_orders=2, fail_rate_pct=15.4
SELECT payment_mode,
       COUNT(*) AS total_orders,
       SUM(CASE WHEN order_status IN ('Returned','Cancelled') THEN 1 ELSE 0 END) AS failed_orders,
       ROUND(100.0 * SUM(CASE WHEN order_status IN ('Returned','Cancelled') THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0), 1) AS fail_rate_pct
FROM kirankart_orders
GROUP BY payment_mode
ORDER BY fail_rate_pct DESC;

-- [S-05 / SQL-11] (Medium | SLA Bucket Diagnostics) Delivery time bucket vs average rating and return/cancel rate (SLA cliff).
-- Hint: Use CASE WHEN to bucket delivery_mins into <=15, 16-20, 21-25, 26-35, 36+.
-- Verified 100-row output: 5 row(s) | Top: sla_bucket=1. <=15 min, orders=16, avg_rating=4.83, fail_pct=0.0
SELECT CASE
         WHEN delivery_mins <= 15 THEN '1. <=15 min'
         WHEN delivery_mins <= 20 THEN '2. 16-20 min'
         WHEN delivery_mins <= 25 THEN '3. 21-25 min'
         WHEN delivery_mins <= 35 THEN '4. 26-35 min'
         ELSE '5. 36+ min'
       END AS sla_bucket,
       COUNT(*) AS orders,
       ROUND(AVG(customer_rating), 2) AS avg_rating,
       ROUND(100.0 * SUM(CASE WHEN order_status <> 'Delivered' THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0), 1) AS fail_pct
FROM kirankart_orders
GROUP BY sla_bucket
ORDER BY sla_bucket;

-- ============================================================================
-- Want all 30 Graded SQL Drills (Easy -> Medium -> Hard -> Staff: Window LAG,
-- DENSE_RANK, Pareto 80/20, MRR Waterfall, NRR/GRR, RFM & Simpson's Paradox)
-- across 6 Indian CSVs + 13-Tab Workbook + 12-Page PDF?
-- Unlock the Complete Kit: https://topmate.io/deskkitindia/2446813
-- ============================================================================
