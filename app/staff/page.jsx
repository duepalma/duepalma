import {notFound} from 'next/navigation';
import {canAccessStaff,resolveStaffIdentity} from '../../lib/staff-access.mjs';
export const dynamic = 'force-dynamic';
export const metadata = {robots:{index:false,follow:false}};
export default async function StaffPage(){
  const identity = await resolveStaffIdentity();
  if (!canAccessStaff(identity)) notFound();
  return <main className="concept"><p className="eyebrow">DUE / STAFF</p><h1>Reservierungen</h1><p>Die Verwaltung ist noch nicht mit einer Datenbank verbunden.</p></main>;
}
