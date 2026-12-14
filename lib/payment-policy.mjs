// arrivalInstant must be a trusted server-derived UTC instant for Europe/Madrid.
export function paymentAction({event,arrivalInstant,now=new Date(),paymentStatus,captureBefore}){
 const arrival=new Date(arrivalInstant).getTime(), current=new Date(now).getTime();
 if(!Number.isFinite(arrival)||!Number.isFinite(current))throw new Error('Invalid timestamp');
 if(!['cancel','attended','no_show'].includes(event))throw new Error('Invalid event');
 if(event==='no_show'&&current<arrival)throw new Error('Arrival not reached');
 const action=event==='attended'||(event==='cancel'&&arrival-current>=48*3600000)?'release':'capture';
 if(paymentStatus!=='requires_capture')return {action:'manual_review',reason:'No active authorization'};
 if(action==='capture'&&(!captureBefore||!Number.isFinite(new Date(captureBefore).getTime())||new Date(captureBefore).getTime()<=current))return {action:'manual_review',reason:'Authorization expiry unknown or reached'};
 return {action};
}
