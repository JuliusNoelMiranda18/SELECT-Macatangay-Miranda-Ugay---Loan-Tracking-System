BEGIN;
COMMIT;
ROLLBACK;

-- 1. PERSON TABLE
CREATE TABLE person (
    person_id UUID DEFAULT gen_random_uuid(),
    first_name VARCHAR(50) NOT NULL,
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
    group_member_id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    person_group_id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    person_id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

    CONSTRAINT group_member_fk primary key (group_member_id),
    CONSTRAINT person_group_id_pk foreign key (person_group_id) references person_group(person_group_id),
    CONSTRAINT person_id_pk foreign key (person_id) references person(person_id)
);

-- 4.