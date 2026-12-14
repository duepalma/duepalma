import test from 'node:test';
import assert from 'node:assert/strict';
import {validDate,remainingSeats,canReserve} from './reservations.mjs';
const date='2026-12-20';
const bookings=[{date,guests:6,status:'confirmed'},{date,guests:2,status:'cancelled'},{date:'2026-12-21',guests:10,status:'confirmed'}];
test('capacity across whole evening',()=>{assert.equal(remainingSeats(date,bookings),4);assert.equal(canReserve(date,4,bookings),true);assert.equal(canReserve(date,5,bookings),false)});
test('empty evening and invalid party sizes',()=>{assert.equal(canReserve(date,10,[]),true);for(const n of [0,11,1.5,'2',NaN])assert.equal(canReserve(date,n,[]),false)});
test('calendar validation',()=>{assert.equal(validDate('2026-02-29'),false);assert.equal(validDate('2028-02-29'),true);assert.equal(validDate('2026-2-01'),false)});
test('invalid stored records fail closed',()=>{assert.throws(()=>remainingSeats(date,[{date,guests:-1,status:'confirmed'}]));assert.throws(()=>remainingSeats(date,[{date,guests:2,status:'unknown'}]))});
test('overcapacity never returns negative seats',()=>{assert.equal(remainingSeats(date,[...bookings,{date,guests:6,status:'confirmed'}]),0)});
test('every valid party size respects remaining nightly capacity',()=>{for(let occupied=0;occupied<=10;occupied++){const records=occupied?[{date,guests:occupied,status:'confirmed'}]:[];for(let guests=1;guests<=10;guests++)assert.equal(canReserve(date,guests,records),occupied+guests<=10)}});

import {requiredTables,authorizationCents,allocateTables} from './reservations.mjs';
test('all custom party sizes',()=>{[1,1,2,2,2,3,3,4,4,5].forEach((n,i)=>{assert.equal(requiredTables(i+1),n);assert.equal(authorizationCents(i+1),(i+1)*3500)})});
test('allocation respects configured combinations and blocks',()=>{const options={date,guests:5,bookings:[],combinations:[['T1','T2'],['T3','T4']]};assert.deepEqual(allocateTables(options),['T1','T2']);assert.deepEqual(allocateTables({...options,blockedTables:['T1']}),['T3','T4']);assert.equal(allocateTables({...options,blockedTables:['T1','T3']}),null)});
test('allocation respects total guests and existing tables',()=>{const options={date,guests:5,bookings:[{date,guests:6,status:'confirmed',tables:['T1','T2','T3']}],combinations:[['T4','T5']]};assert.equal(allocateTables(options),null);assert.deepEqual(allocateTables({...options,guests:4}),['T4','T5'])});
