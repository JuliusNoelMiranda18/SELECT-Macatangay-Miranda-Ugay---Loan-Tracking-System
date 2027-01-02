--- sample_data.sql

-- NOTE: IDs are random (gen_random_uuid()), but I set them here so it's easy to see which rows are connected
-- 01-05 = person, a = group, e = entry, f = term, b = share

-- 1. PERSON (Zoe is the app user)
INSERT INTO person (person_id, first_name, middle_name, last_name, is_user) VALUES
    ('00000000-0000-0000-0000-000000000001', 'Zoe', 'Rayne', 'Grizzbolt', TRUE),
    ('00000000-0000-0000-0000-000000000002', 'Lily', NULL, 'Lyleen', FALSE),
    ('00000000-0000-0000-0000-000000000003', 'Axel', NULL, 'Orserk', FALSE),
    ('00000000-0000-0000-0000-000000000004', 'Marcus', NULL, 'Faleris', FALSE),
    ('00000000-0000-0000-0000-000000000005', 'Victor', NULL, 'Shadowbeak', FALSE);

-- 2. PERSON GROUP (Tower Bosses)
INSERT INTO person_group (person_group_id, person_group_name) VALUES
    ('00000000-0000-0000-0000-0000000000a1', 'Tower Bosses'); -- tower bosses group

-- 3. GROUP MEMBER (Zoe, Lily, and Axel are group members of tower bosses)
INSERT INTO group_member (person_group_id, person_id) VALUES
    ('00000000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-000000000001'),
    ('00000000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-000000000002'),
    ('00000000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-000000000003');

-- 4. ENTRY (one of each type)
INSERT INTO entry (entry_id, lender_id, borrower_id, entry_name, transaction_type, date_borrowed, amount_borrowed, reference_id) VALUES
    -- Marcus borrowed from Zoe
    ('00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000004', 'Pal Spheres', 'Straight', '2026-12-20', 500, 'MFZRG'),
    -- Zoe borrowed from Victor
    ('00000000-0000-0000-0000-0000000000e2', '00000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000001', 'Pal Bed', 'Installment', '2026-12-01', 900, 'ZRGVS'),
    -- Group 'Tower Bosses' borrowed from Zoe, so no borrower_id
    ('00000000-0000-0000-0000-0000000000e3', '00000000-0000-0000-0000-000000000001', NULL, 'Cake', 'Group', '2026-12-25', 900, 'Tower BossesZRG');

-- 5. GROUP ENTRY (Cake)
INSERT INTO group_entry (entry_id, person_group_id) VALUES
    ('00000000-0000-0000-0000-0000000000e3', '00000000-0000-0000-0000-0000000000a1');

-- 6. INSTALLMENT ENTRY (Pal Bed: 3 terms, every 15th)
INSERT INTO installment_entry (entry_id, start_date, payment_frequency, payment_day, payment_terms, payment_amount_per_term) VALUES
    ('00000000-0000-0000-0000-0000000000e2', '2026-12-15', 'Monthly', 15, 3, 300);

-- 7. PAYMENT ALLOCATION (Cake: 900 divided by 3)
INSERT INTO payment_allocation (allocation_id, entry_id, person_id, description, amount) VALUES
    ('00000000-0000-0000-0000-0000000000b1', '00000000-0000-0000-0000-0000000000e3', '00000000-0000-0000-0000-000000000001', 'Zoe share', 300),
    ('00000000-0000-0000-0000-0000000000b2', '00000000-0000-0000-0000-0000000000e3', '00000000-0000-0000-0000-000000000002', 'Lily share', 300),
    ('00000000-0000-0000-0000-0000000000b3', '00000000-0000-0000-0000-0000000000e3', '00000000-0000-0000-0000-000000000003', 'Axel share', 300);

-- 8. INSTALLMENT TERM (Pal Bed)
INSERT INTO installment_term (term_id, entry_id, term_number, due_date, amount_due) VALUES
    ('00000000-0000-0000-0000-0000000000f1', '00000000-0000-0000-0000-0000000000e2', 1, '2026-12-15', 300),
    ('00000000-0000-0000-0000-0000000000f2', '00000000-0000-0000-0000-0000000000e2', 2, '2027-01-15', 300),
    ('00000000-0000-0000-0000-0000000000f3', '00000000-0000-0000-0000-0000000000e2', 3, '2027-02-15', 300);

-- 9. PAYMENT
INSERT INTO payment (entry_id, payer_id, term_id, allocation_id, payment_date, payment_amount) VALUES
    -- straight: Marcus paid part of Pal Spheres
    ('00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-000000000004', NULL, NULL, '2026-12-28', 200),
    -- installment: Zoe paid term 1 of Pal Bed
    ('00000000-0000-0000-0000-0000000000e2', '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000f1', NULL, '2026-12-15', 300),
    -- group: Axel paid Lily's share of Cake
    ('00000000-0000-0000-0000-0000000000e3', '00000000-0000-0000-0000-000000000003', NULL, '00000000-0000-0000-0000-0000000000b2', '2026-12-26', 300);

--  OPTIONAL COLUMNS
UPDATE entry
SET description = 'Marcus ran out of spheres',
    notes = 'Said he will pay in January',
    payment_notes = 'GCash or cash'
WHERE entry_id = '00000000-0000-0000-0000-0000000000e1';

UPDATE installment_entry
SET notes = 'Due every 15th'
WHERE entry_id = '00000000-0000-0000-0000-0000000000e2';

UPDATE payment_allocation
SET notes = 'Axel will cover this'
WHERE allocation_id = '00000000-0000-0000-0000-0000000000b2';

UPDATE payment
SET notes = 'Axel paid for Lily'
WHERE entry_id = '00000000-0000-0000-0000-0000000000e3';