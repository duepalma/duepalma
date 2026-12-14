import {validDate,requiredTables,authorizationCents} from './reservations.mjs';
export function validateBooking(input,now=new Date()){
 if(!input||typeof input!=='object')throw new Error('Invalid request');
 const {date,guests,arrival,accepted}=input;
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
 if(!validDate(date)||date<today)throw new Error('Invalid date');
 if(!Number.isInteger(guests)||guests<1||guests>10)throw new Error('Invalid party size');
 if(!['19:00','19:15','19:30'].includes(arrival))throw new Error('Invalid arrival');
 const local=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now);
 if(date===today&&arrival<=local)throw new Error('Arrival has passed');
 if(accepted!==true)throw new Error('Terms must be accepted');
 const name=typeof input.name==='string'?input.name.trim():'';
 const email=typeof input.email==='string'?input.email.trim():'';
 if(!name||name.length>120||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new Error('Invalid contact');
 const phone=typeof input.phone==='string'?input.phone.trim().replace(/[ ()-]/g,''):'';
 if(!/^\+[1-9]\d{6,14}$/.test(phone))throw new Error('Invalid international phone number');
 return {date,guests,arrival,name,email,phone,acceptedAt:now.toISOString(),tables:requiredTables(guests),amountCents:authorizationCents(guests)};
}
