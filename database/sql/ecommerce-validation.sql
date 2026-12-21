-- QA Portfolio: generic e-commerce database validation examples

-- 1) Duplicate SKU detection
SELECT sku, COUNT(*) AS duplicate_count
FROM product_variants
GROUP BY sku
HAVING COUNT(*) > 1;

-- 2) Negative inventory should normally be investigated
SELECT variant_id, quantity
FROM inventory
WHERE quantity < 0;

-- 3) Orphan order items
SELECT oi.id, oi.order_id
FROM order_items oi
LEFT JOIN orders o ON o.id = oi.order_id
WHERE o.id IS NULL;

-- 4) Reconcile stored order total with calculated line totals
SELECT
    o.id,
    o.total AS stored_total,
    SUM(oi.quantity * oi.unit_price) AS calculated_items_total
FROM orders o
JOIN order_items oi ON oi.order_id = o.id
GROUP BY o.id, o.total
HAVING ABS(o.total - SUM(oi.quantity * oi.unit_price)) > 0.01;

-- 5) Missing mandatory customer identity values
SELECT id, email
FROM customers
WHERE email IS NULL OR TRIM(email) = '';
