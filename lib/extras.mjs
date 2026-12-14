export const extras=[
{id:'champagne',cents:9500,en:'Champagne Welcome',de:'Champagner-Empfang',es:'Bienvenida con champán'},
{id:'roses',cents:3500,en:'A Touch of Romance',de:'Rote Rosen am Tisch',es:'Rosas rojas en la mesa'},
{id:'cake',cents:2900,en:'Birthday Surprise',de:'Geburtstagskuchen mit Kerzen',es:'Tarta de cumpleaños con velas'}];
export function quoteExtras(ids=[]){if(!Array.isArray(ids)||new Set(ids).size!==ids.length||ids.some(id=>!extras.some(e=>e.id===id)))throw new Error('Invalid extras');return extras.filter(e=>ids.includes(e.id)).map(({id,cents})=>({id,cents}));}
