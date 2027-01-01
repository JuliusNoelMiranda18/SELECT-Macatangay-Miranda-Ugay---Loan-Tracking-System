--- views.sql

-- 2a. group_summary view with all members of a grp in one row
CREATE VIEW group_view_summary AS
SELECT pg.person_group_id,
       pg.person_group_name,
       STRING_AGG(p.first_name || ' ' || COALESCE(p.middle_name || ' ', '') || p.last_name, ', ') AS members
FROM person_group pg
LEFT JOIN group_member gm ON pg.person_group_id = gm.person_group_id
LEFT JOIN person p ON gm.person_id = p.person_id
GROUP BY pg.person_group_id;

-- -- 2a. group_summary view but per member. for editing adding and deleting members (uncomment if needed)
-- CREATE VIEW group_editing_view AS
-- SELECT pg.person_group_id,
--        pg.person_group_name,
--        p.person_id,
--        p.first_name || ' ' || COALESCE(p.middle_name || ' ', '') || p.last_name as member_name
-- FROM person_group pg
-- LEFT JOIN group_member gm ON pg.person_group_id = gm.person_group_id
-- LEFT JOIN person p ON gm.person_id = p.person_id;

-- 2a. persons including user
CREATE VIEW person_summary AS
SELECT person_id,
       first_name || ' ' || COALESCE(middle_name || ' ', '') || last_name AS full_name,
       is_user
FROM person;

-- 3a, 4a, 5a, 6a default view mode
CREATE VIEW entry_summary AS
SELECT e.entry_id,
       e.entry_name,
       e.transaction_type,
       l.first_name || ' ' || COALESCE(l.middle_name || ' ', '') || l.last_name AS lender,
       -- if we have no borrower person, its a group, show the group name.
       COALESCE(b.first_name || ' ' || COALESCE(b.middle_name || ' ', '') || b.last_name, pg.person_group_name || ' (Group)') AS borrower,
       e.amount_borrowed,
       e.amount_borrowed - COALESCE(SUM(p.payment_amount), 0) AS amount_remaining,
       CASE
           WHEN COALESCE(SUM(p.payment_amount), 0) = 0 THEN 'UNPAID'
           WHEN SUM(p.payment_amount) < e.amount_borrowed THEN 'PARTIALLY PAID'
           ELSE 'PAID'
        END as status,
       e.reference_id,
       e.description,
       e.date_borrowed,
       e.date_fully_paid,
       e.notes,
       e.payment_notes
FROM entry e
JOIN person l on e.lender_id = l.person_id --l is for lender
LEFT JOIN person b on e.borrower_id = b.person_id --b is for borrower
LEFT JOIN group_entry ge on ge.entry_id = e.entry_id
LEFT JOIN person_group pg on pg.person_group_id = ge.person_group_id
LEFT JOIN payment p on p.entry_id = e.entry_id
GROUP BY e.entry_id, l.person_id, b.person_id ,pg.person_group_id;

-- 4b, 5e, 6c. payment_record (payee = the person who paid, according to specs)
CREATE VIEW payment_record AS
SELECT p.payment_id,
       p.entry_id,
       p.payment_date,
       p.payment_amount,
       p.payer_id AS payee_id,
       pr.first_name || ' ' || COALESCE(pr.middle_name || ' ', '') || pr.last_name AS payee,
       -- whose share was paid, only for group entries
       o.first_name || ' ' || COALESCE(o.middle_name || ' ', '') || o.last_name AS paid_for,
       p.notes
FROM payment p
         JOIN person pr ON pr.person_id = p.payer_id
         LEFT JOIN payment_allocation pa ON pa.allocation_id = p.allocation_id
         LEFT JOIN person o ON o.person_id = pa.person_id;

-- 5c. term_summary
CREATE VIEW term_summary AS
SELECT it.term_id,
       ie.entry_id,
       it.term_number,
       it.due_date,
       it.amount_due,
       COALESCE(SUM(p.payment_amount), 0) AS amount_paid,
       CASE
           WHEN it.is_skipped THEN 'SKIPPED'
           WHEN COALESCE(SUM(p.payment_amount), 0) >= it.amount_due THEN 'PAID'
           WHEN CURRENT_DATE < ie.start_date THEN 'NOT STARTED'
           WHEN CURRENT_DATE > it.due_date THEN 'DELINQUENT'
           ELSE 'UNPAID'
           END AS term_status
FROM installment_term it
         JOIN installment_entry ie ON it.entry_id = ie.entry_id
         LEFT JOIN payment p ON p.term_id = it.term_id
GROUP BY it.term_id, ie.entry_id;

-- 5b. installment_details
-- must be below entry_summary and term_summary, since it uses both
CREATE VIEW installment_details AS
SELECT ie.entry_id,
       CASE
           WHEN es.status = 'PAID' THEN 'PAID'
           WHEN CURRENT_DATE < ie.start_date THEN 'NOT STARTED'
           -- if any term is late, the whole plan is delinquent
           WHEN EXISTS (
               SELECT 1 FROM term_summary ts
               WHERE ts.entry_id = ie.entry_id AND ts.term_status = 'DELINQUENT'
           ) THEN 'DELINQUENT'
           -- if the current term (next unpaid one) is skipped
           WHEN (
                    SELECT ts.term_status FROM term_summary ts
                    WHERE ts.entry_id = ie.entry_id
                      AND ts.due_date >= CURRENT_DATE
                      AND ts.term_status <> 'PAID'
                    ORDER BY ts.due_date
                    LIMIT 1
                ) = 'SKIPPED' THEN 'SKIPPED'
           ELSE 'UNPAID'
           END AS installment_status,
       ie.start_date,
       ie.payment_frequency,
       ie.payment_day,
       ie.payment_terms,
       ie.payment_amount_per_term,
       -- paid / borrowed x 100, rounded to 2 decimal places
       ROUND((es.amount_borrowed - es.amount_remaining) / es.amount_borrowed * 100, 2) AS percent_paid,
       ie.notes
FROM installment_entry ie
JOIN entry_summary es ON es.entry_id = ie.entry_id;


-- 6b. allocation_summary
CREATE VIEW allocation_summary AS
SELECT pa.allocation_id,
       pa.entry_id,
       m.first_name || ' ' || COALESCE(m.middle_name || ' ', '') || m.last_name AS member,
       pa.description,
       pa.amount,
       ROUND(pa.amount / e.amount_borrowed * 100, 2) AS percentage_of_total,
       CASE
           WHEN COALESCE(SUM(p.payment_amount), 0) = 0 THEN 'UNPAID'
           WHEN COALESCE(SUM(p.payment_amount), 0) < pa.amount THEN 'PARTIALLY PAID'
           ELSE 'PAID'
           END AS payment_allocation_status,
       pa.notes
FROM payment_allocation pa
         JOIN person m ON m.person_id = pa.person_id
         JOIN entry e ON e.entry_id = pa.entry_id
         LEFT JOIN payment p ON p.allocation_id = pa.allocation_id
GROUP BY pa.allocation_id, m.person_id, e.entry_id;

-- 7a. all_payments_record
CREATE VIEW all_payments_record AS
SELECT p.payment_id,
       p.entry_id,
       p.payment_date,
       e.entry_name,
       e.transaction_type,
       pr.first_name || ' ' || COALESCE(pr.middle_name || ' ', '') || pr.last_name AS payee,
       l.first_name || ' ' || COALESCE(l.middle_name || ' ', '') || l.last_name AS lender,
       p.payment_amount AS amount_paid,
       p.notes
FROM payment p
JOIN entry e ON e.entry_id = p.entry_id
JOIN person pr ON pr.person_id = p.payer_id
JOIN person l ON l.person_id = e.lender_id;