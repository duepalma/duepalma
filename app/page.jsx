'use client';
import {useState,useEffect} from 'react';
import ReservationPreview from './ReservationPreview';
const copy={
 en:{hero:'An evening for ten.',intro:'Handmade pasta. An intimate table. A different kind of evening in Palma.',discover:'Discover DUE',concept:'Made by hand.',description:'A small menu, fresh pasta and time to enjoy it.',menu:'Menu',menuIntro:'A small selection, shaped by the season and our kitchen.',courses:['Starters','Handmade pasta','Desserts'],menuNote:'Our current dishes will be announced here.',reserve:'Reservations',closed:'Reservations are not open online yet.',nav:'Main navigation',language:'Language',skip:'Skip to content'},
 de:{hero:'Ein Abend für zehn.',intro:'Handgemachte Pasta. Ein intimer Ort. Ein besonderer Abend in Palma.',discover:'DUE entdecken',concept:'Von Hand gemacht.',description:'Eine kleine Karte, frische Pasta und Zeit zum Genießen.',menu:'Speisekarte',menuIntro:'Eine kleine Auswahl, geprägt von der Saison und unserer Küche.',courses:['Vorspeisen','Handgemachte Pasta','Desserts'],menuNote:'Unsere aktuellen Gerichte werden hier bekannt gegeben.',reserve:'Reservieren',closed:'Online-Reservierungen sind noch nicht verfügbar.',nav:'Hauptnavigation',language:'Sprache',skip:'Zum Inhalt springen'},
 es:{hero:'Una noche para diez.',intro:'Pasta artesanal. Un espacio íntimo. Una noche diferente en Palma.',discover:'Descubre DUE',concept:'Hecho a mano.',description:'Una carta pequeña, pasta fresca y tiempo para disfrutar.',menu:'Carta',menuIntro:'Una pequeña selección, marcada por la temporada y nuestra cocina.',courses:['Entrantes','Pasta artesanal','Postres'],menuNote:'Próximamente anunciaremos nuestros platos actuales.',reserve:'Reservas',closed:'Las reservas online aún no están disponibles.',nav:'Navegación principal',language:'Idioma',skip:'Saltar al contenido'}
};
export default function Home(){
 const [lang,setLang]=useState('en');
 useEffect(()=>{try{const saved=localStorage.getItem('due-language');if(Object.hasOwn(copy,saved))setLang(saved)}catch{}},[]);
 function chooseLanguage(value){setLang(value);try{localStorage.setItem('due-language',value)}catch{}}
 useEffect(()=>{document.documentElement.lang=lang},[lang]);
 const t=copy[lang];
 return <>
 <a className="skip-link" href="#home">{t.skip}</a>
 <header><a className="brand" href="#home">DUE<span>PALMA</span></a>
 <nav className="site-nav" aria-label={t.nav}><a href="#concept">{t.discover}</a><a href="#menu">{t.menu}</a><a href="#reservations">{t.reserve}</a></nav>
 <nav className="languages" aria-label={t.language}>{Object.keys(copy).map(l=><button key={l} lang={l} aria-pressed={lang===l} onClick={()=>chooseLanguage(l)}>{l.toUpperCase()}</button>)}</nav></header>
 <main id="home" tabIndex={-1}><section className="hero"><div className="intro"><p className="eyebrow">PALMA · MALLORCA</p><h1>{t.hero}</h1><p>{t.intro}</p><a className="link" href="#concept">{t.discover} ↓</a></div></section>
 <section id="concept" className="concept"><p className="eyebrow">DUE / 01</p><h2>{t.concept}</h2><p>{t.description}</p><a className="link" href="#menu">{t.menu}</a></section>
 <section id="menu" className="menu-section"><p className="eyebrow">DUE / 02</p><h2>{t.menu}</h2><p>{t.menuIntro}</p><ol className="courses">{t.courses.map((course,i)=><li key={i}><span aria-hidden="true">0{i+1}</span><h3>{course}</h3></li>)}</ol><p>{t.menuNote}</p><a className="link" href="#reservations">{t.reserve}</a></section>
 <section id="reservations" className="concept"><p className="eyebrow">DUE / 03</p><h2>{t.reserve}</h2><p>{t.closed}</p><ReservationPreview lang={lang}/></section></main><footer>DUE · PALMA DE MALLORCA</footer></>
}
