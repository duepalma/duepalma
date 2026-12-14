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
