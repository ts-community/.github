"use strict";

// Shared renderer for the organization profile. No external dependencies.

function esc(value){return String(value??"—").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;");}

function frame(title,description,kicker,body){
return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="192" viewBox="0 0 400 192" role="img" aria-labelledby="title desc">
<title id="title">${esc(title)}</title><desc id="desc">${esc(description)}</desc>
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#0D1117"/><stop offset="1" stop-color="#151C2E"/></linearGradient><linearGradient id="accent"><stop stop-color="#1F6FEB"/><stop offset="1" stop-color="#A981FF"/></linearGradient></defs>
<rect x=".5" y=".5" width="399" height="191" rx="12" fill="url(#bg)" stroke="#30363D"/>
<rect x="18" y="20" width="3" height="32" rx="1.5" fill="url(#accent)"/>
<g font-family="Segoe UI, Arial, sans-serif">
<text x="30" y="30" font-size="10" font-weight="700" letter-spacing="1.6" fill="#A5B9EC">${esc(kicker)}</text>
<text x="30" y="50" font-size="18" font-weight="700" fill="#F0F6FC">${esc(title)}</text>
<path d="M18 64H382" stroke="#30363D"/>
${body}
</g></svg>\n`;
}

function statsSvg(stats){
const items=[["Repositorios",stats.repositories],["Commits",stats.commits],["Estrellas",stats.stars],["Forks",stats.forks]];
const body=items.map(([name,value],i)=>{const x=18+(i%2)*184; const y=76+Math.floor(i/2)*50;return `<g transform="translate(${x} ${y})"><rect width="176" height="43" rx="7" fill="#161E2D" stroke="#28354D"/><text x="12" y="16" font-size="11" fill="#B5C4D8">${esc(name)}</text><text x="12" y="34" font-size="19" font-weight="700" fill="#F0F6FC">${esc(typeof value==="number"?value.toLocaleString("es-ES"):value)}</text></g>`;}).join("\n");
return frame("Actividad de desarrollo",items.map(([n,v])=>n+": "+v).join(", "),"GITHUB · PROYECTOS PÚBLICOS",body);
}

function languagesSvg(languages){
const valid=languages.filter(l=>Number.isFinite(l.percent)&&l.percent>0);
const first=valid.slice(0,5);
const remaining=Math.max(0,100-first.reduce((sum,l)=>sum+l.percent,0));
const shown=remaining>=0.05?[...first,{name:"Otros",percent:remaining,color:"#8B949E"}]:first;
let x=18;
const bars=shown.map(l=>{const width=364*l.percent/100;const color=/^#[0-9a-f]{6}$/i.test(l.color)?l.color:"#8B949E";const bar=`<rect x="${x.toFixed(2)}" y="80" width="${width.toFixed(2)}" height="9" fill="${color}"/>`;x+=width;return bar;}).join("");
const legend=shown.map((l,i)=>{const cx=18+(i%2)*184;const y=111+Math.floor(i/2)*24;const color=/^#[0-9a-f]{6}$/i.test(l.color)?l.color:"#8B949E";return `<circle cx="${cx+4}" cy="${y-4}" r="4" fill="${color}"/><text x="${cx+14}" y="${y}" font-size="11" fill="#C9D1D9">${esc(l.name)}</text><text x="${cx+169}" y="${y}" text-anchor="end" font-size="11" font-weight="600" fill="#E6EDF3">${l.percent.toLocaleString("es-ES",{minimumFractionDigits:1,maximumFractionDigits:1})}%</text>`;}).join("\n");
const empty=shown.length?"":'<text x="18" y="114" font-size="12" fill="#B5C4D8">Sin datos de lenguajes</text>';
return frame("Lenguajes más utilizados",shown.map(l=>l.name+": "+l.percent.toFixed(1)+"%").join(", "),"GITHUB · DISTRIBUCIÓN DE CÓDIGO",`<defs><clipPath id="bar"><rect x="18" y="80" width="364" height="9" rx="4.5"/></clipPath></defs><rect x="18" y="80" width="364" height="9" rx="4.5" fill="#30363D"/><g clip-path="url(#bar)">${bars}</g>${legend}${empty}`);
}

module.exports = { statsSvg, languagesSvg };

