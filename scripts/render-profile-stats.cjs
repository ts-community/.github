"use strict";

// Organization stats — generated from public repositories only.

function esc(v){return String(v??"—").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");}

function frame(w,title,desc,body){return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="180" viewBox="0 0 ${w} 180" role="img" aria-labelledby="title desc">
<title id="title">${esc(title)}</title><desc id="desc">${esc(desc)}</desc>
<style>
.header{font:600 18px 'Segoe UI',Ubuntu,Arial,sans-serif;fill:#58A6FF}
.stat{font:600 13px 'Segoe UI',Ubuntu,Arial,sans-serif;fill:#C3D1D9}
.lang{font:400 11px 'Segoe UI',Ubuntu,Arial,sans-serif;fill:#C3D1D9}
.row{animation:appear .5s ease-out both}
.bar{animation:grow .9s ease-out both;transform-origin:25px 0}
@keyframes appear{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media(prefers-reduced-motion:reduce){.row,.bar{animation:none}}
</style>
<rect x=".5" y=".5" width="${w-1}" height="179" rx="6" fill="#0D1117"/>
<text class="header" x="25" y="31">${esc(title)}</text>
${body}
</svg>\n`;}

function statsSvg(s){
 const rows=[
 ["Estrellas",s.stars,'<path d="m8 1.5 2 4.1 4.5.6-3.3 3.2.8 4.5L8 11.8l-4 2.1.8-4.5L1.5 6.2l4.5-.6Z"/>'],
 ["Commits",s.commits,'<circle cx="8" cy="8" r="3.5"/><path d="M1 8h3.5m7 0H15"/>'],
 ["Pull requests",s.pull_requests,'<circle cx="4" cy="3" r="2"/><circle cx="4" cy="13" r="2"/><circle cx="12" cy="13" r="2"/><path d="M4 5v6m8 0V6a3 3 0 0 0-3-3H8m2-2L8 3l2 2"/>'],
 ["Issues",s.issues,'<circle cx="8" cy="8" r="6.5"/><path d="M8 4.5v4m0 2.5h.01"/>'],
 ["Forks",s.forks,'<circle cx="4" cy="3" r="2"/><circle cx="12" cy="3" r="2"/><circle cx="8" cy="13" r="2"/><path d="M4 5v1a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3V5m-4 4v2"/>']
 ];
 const content=rows.map(([label,val,icon],i)=>{const y=53+i*23;return `<g class="row" style="animation-delay:${i*85}ms"><g transform="translate(25 ${y-12})" stroke="#1F6FEB" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none">${icon}</g><text class="stat" x="50" y="${y}">${label}:</text><text class="stat" x="245" y="${y}" text-anchor="end">${esc(Number.isFinite(val)?val.toLocaleString("es-ES"):val)}</text></g>`;}).join("\n");
 const count=Number.isFinite(s.repositories)?s.repositories.toLocaleString("es-ES"):"—";
 const ring=`<g class="row" style="animation-delay:200ms"><circle cx="382" cy="93" r="45" fill="none" stroke="#58A6FF" stroke-opacity=".2" stroke-width="5"/><circle cx="382" cy="93" r="45" fill="none" stroke="#58A6FF" stroke-width="2"/><text x="382" y="99" text-anchor="middle" font-family="Segoe UI, Arial" font-size="30" font-weight="700" fill="#C3D1D9">${esc(count)}</text><text x="382" y="117" text-anchor="middle" class="lang">repos públicos</text></g>`;
 return frame(467,"GitHub Stats",rows.map(([n,v])=>n+": "+v).concat("Repositorios: "+count).join(", "),content+"\n"+ring);
}

function languagesSvg(languages){
 const valid=languages.filter(x=>Number.isFinite(x.percent)&&x.percent>0);const shown=valid.slice(0,5);const other=Math.max(0,100-shown.reduce((sum,x)=>sum+x.percent,0));if(shown.length&&other>=.05)shown.push({name:"Otros",percent:other,color:"#8B949E"});let x=25;
 const color=l=>/^#[0-9a-f]{6}$/i.test(l.color)?l.color:"#8B949E";
 const bars=shown.map(l=>{let w=250*l.percent/100;let b=`<rect x="${x.toFixed(2)}" y="50" width="${w.toFixed(2)}" height="9" fill="${color(l)}"/>`;x+=w;return b;}).join("");
 const labels=shown.map((l,i)=>{const x=25+Math.floor(i/3)*130,y=85+(i%3)*26;return `<g class="row" style="animation-delay:${i*80}ms"><circle cx="${x+4}" cy="${y-4}" r="4.5" fill="${color(l)}"/><text class="lang" x="${x+14}" y="${y}">${esc(l.name)} ${l.percent.toLocaleString("es-ES",{minimumFractionDigits:1,maximumFractionDigits:1})}%</text></g>`;}).join("");
 return frame(300,"Most Used Languages",shown.map(l=>l.name+": "+l.percent.toFixed(1)+"%").join(", "),`<defs><clipPath id="clip"><rect x="25" y="50" width="250" height="9" rx="4.5"/></clipPath></defs><rect x="25" y="50" width="250" height="9" rx="4.5" fill="#30363D"/><g clip-path="url(#clip)"><g class="bar">${bars}</g></g>${labels}`);
}

module.exports = { statsSvg, languagesSvg };

