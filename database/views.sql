--- View: entry summary
CREATE VIEW entry_summary AS
SELECT e.entry_id,
       e.entry_name,
       e.transaction_type,
       l.first_name || ' ' || l.last_name AS lender,
       -- if we have no borrower person, its a group, show the group name.
       COALESCE(b.first_name || ' ' || b.last_name, pg.person_group_name || ' (Group)') AS borrower,
       e.amount_borrowed,
       e.amount_borrowed - COALESCE(SUM(p.payment_amount), 0) AS amount_remaining,
       CASE
           WHEN COALESCE(SUM(p.payment_amount), 0) = 0 THEN 'UNPAID'
           WHEN SUM(p.payment_amount) < e.amount_borrowed THEN 'PARTIALLY PAID'
           ELSE 'PAID'
        END as status,
        e.reference_id
FROM entry e
JOIN person l on e.lender_id = l.person_id --l is for lender
LEFT JOIN person b on e.borrower_id = b.person_id --b is for borrower
LEFT JOIN group_entry ge on ge.entry_id = e.entry_id
LEFT JOIN person_group pg on pg.person_group_id = ge.person_group_id
LEFT JOIN payment p on p.entry_id = e.entry_id
GROUP BY e.entry_id, l.person_id, b.person_id ,pg.person_group_id;

-- View: payment allocation