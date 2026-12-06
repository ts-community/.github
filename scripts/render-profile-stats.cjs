"use strict";

// Organization cards follow the visual style of the personal profile.

const ICONS = ["<path fill-rule=\"evenodd\" d=\"M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25zm0 2.445L6.615 5.5a.75.75 0 01-.564.41l-3.097.45 2.24 2.184a.75.75 0 01.216.664l-.528 3.084 2.769-1.456a.75.75 0 01.698 0l2.77 1.456-.53-3.084a.75.75 0 01.216-.664l2.24-2.183-3.096-.45a.75.75 0 01-.564-.41L8 2.694v.001z\"/>","<path fill-rule=\"evenodd\" d=\"M1.643 3.143L.427 1.927A.25.25 0 000 2.104V5.75c0 .138.112.25.25.25h3.646a.25.25 0 00.177-.427L2.715 4.215a6.5 6.5 0 11-1.18 4.458.75.75 0 10-1.493.154 8.001 8.001 0 101.6-5.684zM7.75 4a.75.75 0 01.75.75v2.992l2.028.812a.75.75 0 01-.557 1.392l-2.5-1A.75.75 0 017 8.25v-3.5A.75.75 0 017.75 4z\"/>","<path fill-rule=\"evenodd\" d=\"M7.177 3.073L9.573.677A.25.25 0 0110 .854v4.792a.25.25 0 01-.427.177L7.177 3.427a.25.25 0 010-.354zM3.75 2.5a.75.75 0 100 1.5.75.75 0 000-1.5zm-2.25.75a2.25 2.25 0 113 2.122v5.256a2.251 2.251 0 11-1.5 0V5.372A2.25 2.25 0 011.5 3.25zM11 2.5h-1V4h1a1 1 0 011 1v5.628a2.251 2.251 0 101.5 0V5A2.5 2.5 0 0011 2.5zm1 10.25a.75.75 0 111.5 0 .75.75 0 01-1.5 0zM3.75 12a.75.75 0 100 1.5.75.75 0 000-1.5z\"/>","<path fill-rule=\"evenodd\" d=\"M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8zm9 3a1 1 0 11-2 0 1 1 0 012 0zm-.25-6.25a.75.75 0 00-1.5 0v3.5a.75.75 0 001.5 0v-3.5z\"/>","<path fill-rule=\"evenodd\" d=\"M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z\"/>"];

function esc(v){return String(v??"—").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");}

function frame(w,title,description,body){return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="165" viewBox="0 0 ${w} 165" fill="none" role="img" aria-labelledby="title desc">
  <title id="title">${esc(title)}</title>
  <desc id="desc">${esc(description)}</desc>
  <style>
    .header { font:600 18px 'Segoe UI',Ubuntu,Arial,sans-serif; fill:#58A6FF; }
    .stat { font:700 14px 'Segoe UI',Ubuntu,'Helvetica Neue',Arial,sans-serif; fill:#C3D1D9; }
    .lang-name { font:400 11px 'Segoe UI',Ubuntu,Arial,sans-serif; fill:#C3D1D9; }
    .icon { fill:#1F6FEB; }
    .stagger { animation:fadeInAnimation .3s ease-in-out both; }
    .bar { transform-origin:25px 55px; animation:growWidthAnimation .6s ease-in-out both; }
    @keyframes fadeInAnimation { from { opacity:0; } to { opacity:1; } }
    @keyframes growWidthAnimation { from { transform:scaleX(0); } to { transform:scaleX(1); } }
    @media(prefers-reduced-motion:reduce) { .stagger,.bar { animation:none; } }
    .rank-circle { animation:rankAnimation 1s ease-in-out both; }
    .rank-text { animation:fadeInAnimation .3s ease-in-out both; }
    @keyframes rankAnimation { from { stroke-dashoffset:251.327; } }
    @media(prefers-reduced-motion:reduce) { .rank-circle,.rank-text { animation:none; } }
  </style>
  <rect x=".5" y=".5" width="${w-1}" height="164" rx="4.5" fill="#0D1117"/>
${body}
</svg>\n`;}

// Adapted from github-readme-stats/src/calculateRank.js (MIT).
// Uses aggregate public repository data, not a measured organization percentile.
// All-time commits use the 1000 median; unavailable reviews/followers contribute zero.
function activityRank(s) {
 const exp = x => 1 - 2 ** (-Math.max(0, x));
 const stars = Math.max(0, Number(s.stars) || 0);
 const score = (2 * exp((Number(s.commits) || 0) / 1000)
  + 3 * exp((Number(s.pull_requests) || 0) / 50)
  + exp((Number(s.issues) || 0) / 25) + 4 * stars / (50 + stars)) / 12;
 const percentile = 100 * (1 - score);
 const thresholds = [1,12.5,25,37.5,50,62.5,75,87.5,100];
 const levels = ["S","A+","A","A-","B+","B","B-","C+","C"];
 return {level:levels[thresholds.findIndex(t=>percentile<=t)], offset:(2*Math.PI*40*(1-score)).toFixed(3)};
}

function statsSvg(s){
 const rank=activityRank(s);
 const rows=[
 ["Total Stars Earned",s.stars,ICONS[0]],
 ["Total Commits",s.commits,ICONS[1]],
 ["Total PRs",s.pull_requests,ICONS[2]],
 ["Total Issues",s.issues,ICONS[3]],
 ["Total Forks",s.forks,'<path fill-rule="evenodd" d="M5 5.372a2.25 2.25 0 1 0-1.5 0V7.25A2.75 2.75 0 0 0 6.25 10h1v.628a2.25 2.25 0 1 0 1.5 0V10h1A2.75 2.75 0 0 0 12.5 7.25V5.372a2.25 2.25 0 1 0-1.5 0V7.25A1.25 1.25 0 0 1 9.75 8.5h-3.5A1.25 1.25 0 0 1 5 7.25V5.372zM4.25 2.5a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5zm7.5 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5zM8 12a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z"/>']
 ];
 const content=rows.map(([name,value,icon],i)=>`  <g class="stagger" style="animation-delay:${450+i*150}ms" transform="translate(25 ${25+i*25})">
    <svg class="icon" width="16" height="16" viewBox="0 0 16 16">${icon}</svg>
    <text class="stat" x="25" y="12.5">${esc(name)}:</text>
    <text class="stat" x="224" y="12.5">${esc(value)}</text>
  </g>`).join("\n");
 const ring=`  <g transform="translate(380.5 80.5)">
    <circle r="40" fill="none" stroke="#58A6FF" stroke-opacity=".2" stroke-width="6"/>
    <circle class="rank-circle" r="40" fill="none" stroke="#58A6FF" stroke-opacity=".8" stroke-width="6" stroke-linecap="round" stroke-dasharray="251.327" stroke-dashoffset="${rank.offset}" transform="rotate(-90)"/>
    <text class="rank-text" y="1" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI, Ubuntu, Arial, sans-serif" font-size="24" font-weight="800" fill="#C3D1D9">${rank.level}</text>
    <title>Estimated activity rank (public repositories)</title>
  </g>`;
 return frame(467,"TS Community Brawl GitHub Stats",rows.map(([name,value])=>name+": "+value).join(", ")+", Estimated activity rank: "+rank.level,content+"\n"+ring);
}

function languagesSvg(languages){
 const valid=languages.filter(l=>Number.isFinite(l.percent)&&l.percent>0).sort((a,b)=>b.percent-a.percent);
 const shown=valid.slice(0,5);
 const remainder=100-shown.reduce((sum,l)=>sum+l.percent,0);
 if(shown.length&&remainder>=.05)shown.push({name:"Other",percent:remainder,color:"#8B949E"});
 const color=l=>/^#[0-9a-f]{6}$/i.test(l.color)?l.color:"#8B949E";
 let x=25;
 const bars=shown.map(l=>{const width=250*l.percent/100;const b=`<rect x="${x.toFixed(2)}" y="55" width="${width.toFixed(2)}" height="8" fill="${color(l)}"/>`;x+=width;return b;}).join("");
 const labels=shown.map((l,i)=>{const cx=25+Math.floor(i/3)*130,cy=86+(i%3)*25;const label=l.name.length>13?l.name.slice(0,11)+"…":l.name;return `<g class="stagger" style="animation-delay:${450+(i%3)*150}ms"><circle cx="${cx+5}" cy="${cy}" r="5" fill="${color(l)}"/><text class="lang-name" x="${cx+15}" y="${cy+4}">${esc(label)} ${l.percent.toFixed(2)}%</text></g>`;}).join("\n");
 return frame(300,"Most Used Languages",shown.map(l=>l.name+" "+l.percent.toFixed(2)+"%").join(", "),`  <text class="header" x="25" y="35">Most Used Languages</text>
  <defs><clipPath id="rect-mask"><rect x="25" y="55" width="250" height="8" rx="4"/></clipPath></defs>
  <g clip-path="url(#rect-mask)"><rect x="25" y="55" width="250" height="8" fill="#30363D"/><g class="bar">${bars}</g></g>
${labels}`);
}

module.exports = { statsSvg, languagesSvg };

