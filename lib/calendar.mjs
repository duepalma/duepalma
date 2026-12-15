import {createHash,timingSafeEqual} from 'node:crypto';
export function tokenDigest(token){return createHash('sha256').update(token).digest('hex')}
export function verifyToken(token,digest){if(typeof token!=='string'||token.length<32||typeof digest!=='string'||!/^[a-f0-9]{64}$/.test(digest))return false;return timingSafeEqual(Buffer.from(tokenDigest(token),'hex'),Buffer.from(digest,'hex'))}
const escapeText=v=>String(v??'').replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
function fold(line){let result='',part='',bytes=0;for(const c of line){const n=Buffer.byteLength(c);if(bytes+n>75){result+=part+'\r\n';part=' ';bytes=1}part+=c;bytes+=n}return result+part}
function stamp(v){return new Date(v).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z')}
// Palma evening arrivals are outside DST transition hours.
function palmaStart(date,arrival){
 const local=new Date(date+'T'+arrival+':00Z');
 if(!Number.isFinite(local.getTime())||local.toISOString().slice(0,10)!==date)throw new Error('Invalid calendar date');
 const zone=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',timeZoneName:'longOffset'}).formatToParts(local).find(p=>p.type==='timeZoneName')?.value;
 const offset=/^GMT([+-])(\d{2}):(\d{2})$/.exec(zone??'');
 if(!offset)throw new Error('Invalid Palma offset');
 const minutes=(Number(offset[2])*60+Number(offset[3]))*(offset[1]==='-'?-1:1);
 return stamp(local.getTime()-minutes*60000);
}
export function calendarFeed(bookings,now=new Date()){
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//DUE Palma//Reservations//EN','CALSCALE:GREGORIAN','X-WR-CALNAME:DUE Reservations'];
 for(const b of bookings){
 if(!['confirmed','cancelled'].includes(b.status))continue;
 if(!/^[a-f0-9-]{36}$/i.test(b.id)||!/^\d{4}-\d{2}-\d{2}$/.test(b.date)||!['19:00','19:15','19:30'].includes(b.arrival))throw new Error('Invalid calendar record');
 const start=palmaStart(b.date,b.arrival);
 lines.push('BEGIN:VEVENT','UID:'+b.id+'@duepalma','DTSTAMP:'+stamp(b.updatedAt??now),'DTSTART:'+start,'SUMMARY:'+escapeText('DUE · '+b.guests+' guests'),'DESCRIPTION:'+escapeText('Reserved tables: '+b.tables.length),'STATUS:'+(b.status==='cancelled'?'CANCELLED':'CONFIRMED'),'SEQUENCE:'+Math.max(0,Number.isSafeInteger(b.sequence)?b.sequence:0),'END:VEVENT');
 }
 return [...lines,'END:VCALENDAR'].map(fold).join('\r\n')+'\r\n';
}
