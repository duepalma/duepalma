export const EVENING_CAPACITY = 10;

export function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === value;
}

// Pure domain logic only. Production must check and insert atomically in storage.
export function remainingSeats(date, bookings) {
  if (!validDate(date) || !Array.isArray(bookings)) throw new TypeError('Invalid input');
  let occupied = 0;
  for (const booking of bookings) {
    if (!booking || !validDate(booking.date) || !Number.isInteger(booking.guests) || booking.guests < 1 || booking.guests > EVENING_CAPACITY || !['confirmed','cancelled'].includes(booking.status)) throw new TypeError('Invalid booking');
    if (booking.date === date && booking.status === 'confirmed') occupied += booking.guests;
  }
  return Math.max(0, EVENING_CAPACITY - occupied);
}

export function canReserve(date, guests, bookings) {
  if (!Number.isInteger(guests) || guests < 1 || guests > EVENING_CAPACITY || !validDate(date)) return false;
  return guests <= remainingSeats(date, bookings);
}


export const TABLE_REQUIREMENTS = Object.freeze([0,1,1,2,2,2,3,3,4,4,5]);
export function requiredTables(guests) {
  if (!Number.isInteger(guests) || guests < 1 || guests > 10) throw new RangeError('Invalid party size');
  return TABLE_REQUIREMENTS[guests];
}
export function authorizationCents(guests) {
  requiredTables(guests);
  return guests * 3500;
}
// Supply explicitly configured physically combinable table sets; no assumed floor plan.
// Caller must lock the evening and persist allocation in one database transaction.
export function allocateTables({date, guests, bookings, blockedTables = [], combinations}) {
  if (!canReserve(date, guests, bookings)) return null;
  const ids = ['T1','T2','T3','T4','T5'];
  const occupied = new Set(blockedTables);
  if (blockedTables.some(t => !ids.includes(t))) throw new Error('Invalid blocked table');
  for (const b of bookings) {
    if (b.date !== date || b.status !== 'confirmed') continue;
    if (!Array.isArray(b.tables) || b.tables.length !== requiredTables(b.guests) || new Set(b.tables).size !== b.tables.length) throw new Error('Missing or invalid existing allocation');
    for (const t of b.tables) {
      if (!ids.includes(t) || occupied.has(t)) throw new Error('Conflicting existing allocation');
      occupied.add(t);
    }
  }
  const count = requiredTables(guests);
  const candidates = count === 1 ? ids.map(t => [t]) : combinations;
  if (!Array.isArray(candidates)) throw new Error('Configure table combinations first');
  return candidates.find(c => Array.isArray(c) && c.length === count && new Set(c).size === count && c.every(t => ids.includes(t) && !occupied.has(t)))?.slice() ?? null;
}
