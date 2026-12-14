-- Development migration; requires 001_reservations.sql.
BEGIN;
ALTER TABLE due_private.reservations ADD COLUMN arrival time CHECK (arrival IN ('19:00','19:15','19:30'));
ALTER TABLE due_private.reservations ADD COLUMN guest_name text;
ALTER TABLE due_private.reservations ADD COLUMN guest_email text;
ALTER TABLE due_private.reservations ADD COLUMN stripe_intent text UNIQUE;
ALTER TABLE due_private.reservations ADD COLUMN payment_status text NOT NULL DEFAULT 'unpaid';
ALTER TABLE due_private.reservations ADD COLUMN amount_cents integer GENERATED ALWAYS AS (guests*3500) STORED;
CREATE TABLE due_private.table_combinations (
 tables smallint[] PRIMARY KEY,
 CHECK (cardinality(tables) BETWEEN 1 AND 5),
 CHECK (tables <@ ARRAY[1,2,3,4,5]::smallint[])
);
INSERT INTO due_private.table_combinations VALUES (ARRAY[1]::smallint[]),(ARRAY[2]::smallint[]),(ARRAY[3]::smallint[]),(ARRAY[4]::smallint[]),(ARRAY[5]::smallint[]);
CREATE TABLE due_private.table_claims (
 service_date date NOT NULL REFERENCES due_private.evenings(service_date),
 table_no smallint NOT NULL CHECK (table_no BETWEEN 1 AND 5),
 reservation_id uuid,
 PRIMARY KEY(service_date,table_no),
 FOREIGN KEY(reservation_id,service_date) REFERENCES due_private.reservations(id,service_date)
);
-- Null reservation_id is a staff block. Configure larger combinations before opening.
-- Refuse migration if existing active bookings require manual table assignment.
DO $$ BEGIN
 IF EXISTS (SELECT 1 FROM due_private.reservations WHERE status='confirmed') THEN
 RAISE EXCEPTION 'Existing reservations require table allocation before migration';
 END IF;
END $$;
ALTER FUNCTION due_private.reserve(date,integer) RENAME TO reserve_seats_internal;
CREATE FUNCTION due_private.reserve_tables(p_date date,p_guests integer,p_arrival time,p_name text,p_email text)
RETURNS uuid LANGUAGE plpgsql SECURITY INVOKER SET search_path=pg_catalog,due_private AS $$
DECLARE n integer; chosen smallint[]; bid uuid; opened boolean;
BEGIN
 IF p_guests IS NULL OR p_guests NOT BETWEEN 1 AND 10 OR p_arrival IS NULL OR p_arrival NOT IN ('19:00','19:15','19:30') OR nullif(trim(p_name),'') IS NULL OR nullif(trim(p_email),'') IS NULL THEN RAISE EXCEPTION 'Invalid booking'; END IF;
 SELECT is_open INTO opened FROM due_private.evenings WHERE service_date=p_date FOR UPDATE;
 IF opened IS DISTINCT FROM true THEN RAISE EXCEPTION 'Unavailable'; END IF;
 n := (ARRAY[1,1,2,2,2,3,3,4,4,5])[p_guests];
 SELECT c.tables INTO chosen FROM due_private.table_combinations c
 WHERE cardinality(c.tables)=n AND (SELECT count(DISTINCT t) FROM unnest(c.tables) t)=n
 AND NOT EXISTS (SELECT 1 FROM due_private.table_claims x WHERE x.service_date=p_date AND x.table_no=ANY(c.tables))
 ORDER BY c.tables LIMIT 1;
 IF chosen IS NULL THEN RAISE EXCEPTION 'Unavailable'; END IF;
 bid := due_private.reserve_seats_internal(p_date,p_guests);
 UPDATE due_private.reservations SET arrival=p_arrival,guest_name=p_name,guest_email=p_email WHERE id=bid;
 INSERT INTO due_private.table_claims SELECT p_date,t,bid FROM unnest(chosen) t;
 RETURN bid;
END $$;
CREATE FUNCTION due_private.release_table_claims() RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=pg_catalog,due_private AS $$
BEGIN
 IF NEW.status='cancelled' AND OLD.status<>NEW.status THEN DELETE FROM due_private.table_claims WHERE reservation_id=NEW.id; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER release_table_claims AFTER UPDATE OF status ON due_private.reservations FOR EACH ROW EXECUTE FUNCTION due_private.release_table_claims();
REVOKE ALL ON ALL TABLES IN SCHEMA due_private FROM PUBLIC;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA due_private FROM PUBLIC;
COMMIT;
