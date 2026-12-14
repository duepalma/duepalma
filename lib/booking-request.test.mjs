import test from 'node:test';
import assert from 'node:assert/strict';
import {validateBooking} from './booking-request.mjs';
const now=new Date('2026-12-14T18:10:00Z');
const input={date:'2026-12-17',guests:5,arrival:'19:30',accepted:true,name:'Test Guest',email:'guest@example.com',phone:'+34600123456'};
test('valid booking computes trusted amount and tables',()=>{const r=validateBooking({...input,amountCents:1},now);assert.equal(r.amountCents,17500);assert.equal(r.tables,2)});
test('reject invalid requests',()=>{for(const patch of [{guests:11},{guests:0},{arrival:'20:00'},{accepted:false},{date:'2026-12-13'},{email:'invalid'},{name:''},{phone:''},{phone:'123'},{date:'2026-12-14',arrival:'19:00'}])assert.throws(()=>validateBooking({...input,...patch},now))});
