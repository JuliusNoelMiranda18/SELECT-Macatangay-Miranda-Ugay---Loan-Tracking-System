BEGIN;
COMMIT;
ROLLBACK;
-- todo: format spacing
-- todo: constraints on deletion
-- todo: unique constraints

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
    group_member_id UUID,
    person_group_id UUID NOT NULL,
    person_id UUID NOT NULL,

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

-- 4. ENTRY ATTRIB: RECEIPT
CREATE TABLE entry_receipt (
    entry_receipt_id UUID DEFAULT gen_random_uuid(),
    entry_id UUID NOT NULL,
    receipt BYTEA NOT NULL,

    CONSTRAINT entry_receipt_pk primary key (entry_receipt_id),
    CONSTRAINT entry_fk foreign key (entry_id) references entry(entry_id)
    );

-- 5. GROUP ENTRY
    CREATE TABLE group_entry (
    entry_id UUID,
    person_group_id UUID NOT NULL,

    CONSTRAINT entry_group_pk primary key (entry_id),
    CONSTRAINT entry_id_fk1 foreign key (entry_id) references entry(entry_id),
    CONSTRAINT person_group_id_fk2 foreign key (person_group_id) references person_group(person_group_id)
);

-- 6. INSTALLMENT ENTRY
CREATE TABLE installment_entry (
    entry_id UUID,
    -- installment_status is a derived attribute so we skip
    start_date DATE NOT NULL,
    payment_frequency VARCHAR(10) NOT NULL
       CHECK(payment_frequency in ('Monthly', 'Weekly')),
    payment_day INTEGER NOT NULL
       CHECK ((payment_frequency = 'Monthly' AND payment_day BETWEEN 1 and 28)
                  OR
              (payment_frequency = 'Weekly' AND payment_day BETWEEN 0 and 6)),
    payment_terms INTEGER NOT NULL
       CHECK(payment_terms > 0),
    payment_amount_per_term NUMERIC(12,2) NOT NULL
       CHECK(payment_amount_per_term > 0),
    notes TEXT,

    CONSTRAINT entry_id_pk primary key (entry_id),
    CONSTRAINT entry_id_fk1 foreign key (entry_id) references entry(entry_id)
);

-- 7. PAYMENT_ALLOCATION
CREATE TABLE payment_allocation(
    allocation_id UUID DEFAULT gen_random_uuid(),
    entry_id UUID NOT NULL,
    person_id UUID NOT NULL,
    description TEXT NOT NULL,
    amount NUMERIC(12,2) NOT NULL
    CHECK(amount > 0),
    -- percentage of total payment status are both derived so skip
    notes TEXT,

    CONSTRAINT allocation_id_pk primary key (allocation_id),
    CONSTRAINT entry_id_fk1 foreign key (entry_id) references group_entry(entry_id),
    CONSTRAINT person_id_fk2 foreign key (person_id) references person(person_id)
);

-- 8. INSTALLMENT ENTRY
CREATE TABLE installment_term (
    term_id UUID DEFAULT gen_random_uuid(),
    entry_id UUID NOT NULL,
    term_number INTEGER NOT NULL
        CHECK(term_number > 0),
    due_date DATE NOT NULL,
    amount_due NUMERIC(12,2) NOT NULL,
    is_skipped BOOLEAN DEFAULT FALSE NOT NULL,
    -- term status is derived so we skip

    CONSTRAINT term_id_pk primary key (term_id),
    CONSTRAINT entry_id_fk foreign key (entry_id) references installment_entry(entry_id)
);

-- 9. PAYMENT
CREATE TABLE payment (
    payment_id UUID default gen_random_uuid(),
    entry_id UUID NOT NULL,
    payer_id UUID NOT NULL,
    term_id UUID,
    allocation_id UUID
        CHECK ((term_id IS NULL) or (allocation_id IS NULL)),
    payment_date DATE NOT NULL,
    payment_amount NUMERIC(12,2) NOT NULL
        CHECK(payment_amount > 0),
    -- proof needs own table because multivalued
    notes TEXT,

    CONSTRAINT payment_id_pk primary key (payment_id),
    CONSTRAINT entry_id_fk1 foreign key (entry_id) references entry(entry_id),
    CONSTRAINT payer_id_fk2 foreign key (payer_id) references person(person_id),
    CONSTRAINT term_id_fk3 foreign key (term_id) references installment_term(term_id),
    CONSTRAINT allocation_id_fk4 foreign key (allocation_id) references payment_allocation(allocation_id)
);

-- 9. PAYMENT ATTRIB: PROOF
CREATE TABLE payment_proof (
    payment_proof_id UUID default gen_random_uuid(),
    payment_id UUID NOT NULL,
    proof BYTEA NOT NULL,

    CONSTRAINT payment_proof_pk primary key (payment_proof_id),
    CONSTRAINT payment_id_fk foreign key (payment_id) references payment(payment_id)
);