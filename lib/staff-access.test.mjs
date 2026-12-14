import test from 'node:test';
import assert from 'node:assert/strict';
import {canAccessStaff,resolveStaffIdentity} from './staff-access.mjs';
test('anonymous denied',()=>assert.equal(canAccessStaff(null),false));
test('unverified staff denied',()=>assert.equal(canAccessStaff({subject:'test',role:'staff'}),false));
test('nonstaff denied',()=>assert.equal(canAccessStaff({verified:true,subject:'test',role:'guest'}),false));
test('empty subject denied',()=>assert.equal(canAccessStaff({verified:true,subject:' ',role:'staff'}),false));
test('verified staff policy allows',()=>assert.equal(canAccessStaff({verified:true,subject:'test',role:'staff'}),true));
test('unconfigured resolver denies everyone',async()=>assert.equal(canAccessStaff(await resolveStaffIdentity()),false));
