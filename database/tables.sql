BEGIN;
COMMIT;
ROLLBACK;

-- todo: constraints on deletion

-- 1. PERSON TABLE
CREATE TABLE person (
    person_id UUID DEFAULT gen_random_uuid(),
    first_name VARCHAR(50) NOT NULL,
    -- not all may have middle name
    middle_name  VARCHAR(50),
    last_name VARCHAR(50) NOT NULL,
-- todo: how to make only one is_user that is true?
    is_user BOOLEAN DEFAULT FALSE NOT NULL,

    CONSTRAINT person_pk primary key (person_id)
);

-- 2. GROUP TABLE
CREATE TABLE person_group (
    -- changed from group to person_group bc reserved word, will edit in draw.io later
    person_group_id UUID DEFAULT gen_random_uuid(),
    person_group_name VARCHAR(50) NOT NULL,

    CONSTRAINT person_group_pk primary key (person_group_id)
);

-- 3. GROUP MEMBER
CREATE TABLE group_member (
    group_member_id UUID DEFAULT gen_random_uuid(),
    person_group_id UUID DEFAULT gen_random_uuid(),
    person_id UUID DEFAULT gen_random_uuid(),

    CONSTRAINT group_member_pk primary key (group_member_id),
    CONSTRAINT person_group_id_fk1 foreign key (person_group_id) references person_group(person_group_id),
    CONSTRAINT person_id_fk2 foreign key (person_id) references person(person_id)
);

-- 4. ENTRY
CREATE TABLE entry (
    entry_id UUID DEFAULT gen_random_uuid(),
    lender_id UUID NOT NULL,
    -- borrower_id is empty if grp, needs check constraint
    borrower_id UUID
                   CHECK ((transaction_type = 'Group') = (borrower_id IS NULL)),
    entry_name VARCHAR(100) NOT NULL,
    description TEXT,
    -- transaction_type must only be either of the 3
    transaction_type VARCHAR(20) NOT NULL
                   CHECK (transaction_type in ('Straight', 'Installment', 'Group')),
    date_borrowed DATE,
    date_fully_paid DATE,
    -- amount borrowed must be positive
    amount_borrowed NUMERIC(12,2) NOT NULL
                   CHECK (amount_borrowed > 0),
    -- amount_remaining is derived, so we skip
    -- status is also derived, so we skip
    notes TEXT,
    payment_notes TEXT,
    -- receipt can be multivalued and is optional, so we make a separate table for it
    reference_id VARCHAR(60) NOT NULL,

    CONSTRAINT entry_pk primary key (entry_id),
    CONSTRAINT entry_lender_fk1 foreign key (lender_id) references person(person_id),
    CONSTRAINT entry_borrower_fk2 foreign key (borrower_id) references person(person_id)
);

-- 4. ENTRY: RECEIPT
CREATE TABLE entry_receipt (
    entry_receipt_id UUID DEFAULT gen_random_uuid(),
    entry_id UUID NOT NULL,
    receipt BYTEA NOT NULL,

    CONSTRAINT entry_receipt_pk primary key (entry_receipt_id),
    CONSTRAINT entry_fk foreign key (entry_id) references entry(entry_id)
);
