-- Run with psql -v ON_ERROR_STOP=1 against a disposable migrated database.
begin;
do $$
declare d date := (statement_timestamp() at time zone 'Europe/Madrid')::date + 30;
a uuid; b uuid; rejected boolean := false;
begin
  insert into due_private.evenings values(d,true);
  a := due_private.reserve(d,6);
  b := due_private.reserve(d,4);
  if (select count(*) from due_private.seats where service_date=d) <> 10 then raise exception 'capacity test failed'; end if;
  begin
    perform due_private.reserve(d,1);
  exception when raise_exception then
    if sqlerrm <> 'insufficient seats' then raise; end if;
    rejected := true;
  end;
  if not rejected then raise exception 'overbooking accepted'; end if;
  if (select count(*) from due_private.reservations where service_date=d) <> 2 then raise exception 'failed booking persisted'; end if;
  if not due_private.cancel(a) then raise exception 'cancel failed'; end if;
  if due_private.cancel(a) then raise exception 'duplicate cancellation accepted'; end if;
  perform due_private.reserve(d,6);
  if (select count(*) from due_private.seats where service_date=d) <> 10 then raise exception 'released seats not reusable'; end if;
end $$;
rollback;
