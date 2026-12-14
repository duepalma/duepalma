-- Draft PostgreSQL migration. Apply only to an approved environment.
begin;
create schema due_private;
revoke all on schema due_private from public;
create table due_private.evenings (
  service_date date primary key,
  is_open boolean not null default false
);
-- A reservation occupies one row per seat. Unique seat numbers enforce
-- capacity even if a future writer bypasses the booking function.
create table due_private.reservations (
  id uuid primary key default gen_random_uuid(),
  service_date date not null references due_private.evenings(service_date),
  guests integer not null check (guests between 1 and 10),
  status text not null default 'confirmed' check (status in ('confirmed','cancelled')),
  unique (id, service_date)
);
create table due_private.seats (
  service_date date not null,
  seat_no integer not null check (seat_no between 1 and 10),
  reservation_id uuid not null,
  primary key (service_date, seat_no),
  foreign key (reservation_id, service_date) references due_private.reservations(id, service_date)
);
create function due_private.reserve(p_date date, p_guests integer)
returns uuid language plpgsql security invoker set search_path = pg_catalog, due_private as $$
declare
  v_open boolean;
  v_id uuid;
  v_count integer;
begin
  if p_date is null or p_guests is null or p_guests not between 1 and 10
     or p_date < (statement_timestamp() at time zone 'Europe/Madrid')::date then
    raise exception 'invalid reservation';
  end if;
  select is_open into v_open from due_private.evenings
    where service_date = p_date for update;
  if v_open is distinct from true then raise exception 'evening unavailable'; end if;
  insert into due_private.reservations(service_date, guests) values (p_date,p_guests) returning id into v_id;
  insert into due_private.seats(service_date,seat_no,reservation_id)
    select p_date, n, v_id from generate_series(1,10) as g(n)
    where not exists (select 1 from due_private.seats s where s.service_date=p_date and s.seat_no=n)
    order by n limit p_guests;
  get diagnostics v_count = row_count;
  if v_count <> p_guests then raise exception 'insufficient seats'; end if;
  return v_id;
end;
$$;
create function due_private.cancel(p_id uuid)
returns boolean language plpgsql security invoker set search_path = pg_catalog, due_private as $$
declare v_date date;
begin
  select service_date into v_date from due_private.reservations where id=p_id;
  if not found then return false; end if;
  perform 1 from due_private.evenings where service_date=v_date for update;
  update due_private.reservations set status='cancelled' where id=p_id and status='confirmed';
  if not found then return false; end if;
  delete from due_private.seats where reservation_id=p_id;
  return true;
end;
$$;
revoke all on all tables in schema due_private from public;
revoke all on all functions in schema due_private from public;
commit;
