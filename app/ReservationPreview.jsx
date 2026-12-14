'use client';
import {useState,useEffect} from 'react';
import {EVENING_CAPACITY,validDate} from '../lib/reservations.mjs';

import {palmaDate} from '../lib/palma-date.mjs';

const labels={
 en:{preview:'Reservation preview — bookings are not open',date:'Preferred date',guests:'Guests',choose:'Choose a date',summary:'Your selection (not a booking)',note:'No availability is checked and no data is sent or saved.'},
 de:{preview:'Reservierungsvorschau — Buchungen noch nicht möglich',date:'Wunschdatum',guests:'Gäste',choose:'Datum auswählen',summary:'Deine Auswahl (keine Buchung)',note:'Es wird keine Verfügbarkeit geprüft. Keine Daten werden gesendet oder gespeichert.'},
 es:{preview:'Vista previa — reservas aún no disponibles',date:'Fecha deseada',guests:'Personas',choose:'Elige una fecha',summary:'Tu selección (no es una reserva)',note:'No se comprueba la disponibilidad ni se envían o guardan datos.'}
};
export default function ReservationPreview({lang}){
 const t=labels[lang] || labels.en;
 const [date,setDate]=useState('');
 const [guests,setGuests]=useState(2);
 const [today,setToday]=useState('');
 useEffect(()=>{
  const refresh=()=>setToday(palmaDate());
  refresh();
  const timer=setInterval(refresh,30000);
  window.addEventListener('focus',refresh);
  return ()=>{clearInterval(timer);window.removeEventListener('focus',refresh)};
 },[]);
 const selected=validDate(date)&&today&&date>=today;
 const formatted=selected?new Intl.DateTimeFormat(lang,{dateStyle:'long',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z')):t.choose;
 return <div className="reservation-preview">
  <p className="eyebrow">{t.preview}</p>
  <div className="reservation-fields">
   <label>{t.date}<input type="date" min={today||undefined} value={date} onChange={e=>setDate(e.target.value)}/></label>
   <label>{t.guests}<select value={guests} onChange={e=>setGuests(Number(e.target.value))}>{Array.from({length:EVENING_CAPACITY},(_,i)=><option key={i+1} value={i+1}>{i+1}</option>)}</select></label>
  </div>
  <div className="reservation-summary" aria-live="polite"><p>{t.summary}</p><strong>{formatted} · {guests} {t.guests}</strong></div>
  <p className="reservation-note">{t.note}</p>
 </div>;
}
