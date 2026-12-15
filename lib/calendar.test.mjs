import test from 'node:test';
import assert from 'node:assert/strict';
import {calendarFeed,tokenDigest,verifyToken} from './calendar.mjs';
const booking={id:'12345678-1234-1234-1234-123456789abc',date:'2027-01-02',arrival:'19:15',status:'confirmed',guests:2,tables:['T1'],name:'PRIVATE_NAME',email:'PRIVATE_EMAIL',phone:'PRIVATE_PHONE',paymentStatus:'PRIVATE_PAYMENT'};
test('calendar excludes personal and payment fields',()=>{
 const feed=calendarFeed([booking],new Date('2026-12-15T00:00:00Z'));
 assert.match(feed,/SUMMARY:DUE · 2 guests/);
 assert.match(feed,/DTSTART:20270102T181500Z/);
 assert.doesNotMatch(feed,/PRIVATE_|T1/);
 assert.ok(feed.endsWith('END:VCALENDAR\r\n'));
});
test('pending holds are not exported',()=>assert.doesNotMatch(calendarFeed([{...booking,status:'pending'}]),/BEGIN:VEVENT/));
test('cancelled bookings are marked cancelled',()=>assert.match(calendarFeed([{...booking,status:'cancelled'}]),/STATUS:CANCELLED/));
test('token verification rejects wrong and malformed values',()=>{
 const token='a'.repeat(64),digest=tokenDigest(token);
 assert.equal(verifyToken(token,digest),true);
 assert.equal(verifyToken('b'.repeat(64),digest),false);
 assert.equal(verifyToken('short',digest),false);
 assert.equal(verifyToken(token,'bad'),false);
});

test('summer arrivals use UTC+2',()=>assert.match(calendarFeed([{...booking,date:'2027-07-02'}]),/DTSTART:20270702T171500Z/));
test('invalid calendar dates fail closed',()=>assert.throws(()=>calendarFeed([{...booking,date:'2027-02-30'}])));
