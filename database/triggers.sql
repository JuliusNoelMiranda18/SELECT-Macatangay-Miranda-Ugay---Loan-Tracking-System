--- triggers.sql

-- trigger so only group entries go in group_entry, same for installment (to show the disjoint of both)
CREATE FUNCTION check_entry_type()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 from entry
        WHERE entry_id = NEW.entry_id AND transaction_type = TG_ARGV[0]
    ) THEN
        RAISE exception 'Only % entries are allowed in this table', TG_ARGV[0]
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_group_entry_type
    BEFORE INSERT OR UPDATE ON group_entry
    FOR EACH ROW
    EXECUTE FUNCTION check_entry_type('Group');

CREATE TRIGGER trg_installment_entry_type
    BEFORE INSERT OR UPDATE ON installment_entry
    FOR EACH ROW
EXECUTE FUNCTION check_entry_type('Installment');