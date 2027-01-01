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

-- 3a. default view mode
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

-- 4b. payment_record

-- 5b. term_summary

-- 5b. installment_summary

-- 6b. allocation_summary