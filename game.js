/* ZEITSCHULD © 2026 Ralf Peter Jung. Alle Rechte vorbehalten. */
'use strict';
const KEY='zeitschuld-save-v2';
const fresh=()=>({year:2040,round:1,max:20,money:1000000,population:10000,happiness:65,debt:0,economy:50,research:20,energy:50,stability:65});
let s=fresh();
const A=[
{icon:'⏳',title:'Kapital aus der Zukunft',text:'Hole sofort Geld aus dem Jahr 2070. Die Zukunft verliert Reserven.',e:{money:650000,debt:13,economy:4,happiness:2},l:['+650.000 €','+13 % Zeitschuld','+4 Wirtschaft']},
{icon:'⚡',title:'Fusionskraftwerk bauen',text:'Billige Energie stärkt Industrie und Bevölkerung, kostet aber viel Geld.',e:{money:-420000,energy:18,economy:9,happiness:5,debt:2},l:['−420.000 €','+18 Energie','+9 Wirtschaft']},
{icon:'🧠',title:'Bildung und Forschung',text:'Universitäten stabilisieren deine Zukunft und verbessern die Wirtschaft.',e:{money:-300000,research:16,economy:5,happiness:6,debt:-4},l:['−300.000 €','+16 Forschung','−4 % Zeitschuld']},
{icon:'🏙️',title:'Neue Wohnviertel',text:'Bezahlbarer Wohnraum zieht Menschen an und erhöht die Zufriedenheit.',e:{money:-260000,population:1800,happiness:9,economy:3,debt:1},l:['−260.000 €','+1.800 Einwohner','+9 Zufriedenheit']},
{icon:'🤖',title:'Industrie automatisieren',text:'Produktion und Gewinn steigen, doch Arbeitsplätze gehen verloren.',e:{money:320000,economy:12,happiness:-7,research:5,debt:5},l:['+320.000 €','+12 Wirtschaft','−7 Zufriedenheit']},
{icon:'🌀',title:'Zeitlinie reparieren',text:'Schließe Paradoxien und senke die Zeitschuld.',e:{money:-500000,debt:-18,stability:11,happiness:3},l:['−500.000 €','−18 % Zeitschuld','+11 Stabilität']}
];
const E=[
['Wirtschaftsboom','Neue Firmen siedeln sich an.',()=>s.economy>=60,()=>{s.money+=180000;s.happiness+=3}],
['Energieknappheit','Unternehmen drosseln ihre Produktion.',()=>s.energy<40,()=>{s.money-=120000;s.economy-=5;s.happiness-=4}],
['Zeitflimmern','Menschen erinnern sich an eine andere Vergangenheit.',()=>s.debt>=35,()=>{s.happiness-=6;s.stability-=6}],
['Forschungserfolg','Neue Speichertechnik senkt den Energieverbrauch.',()=>s.research>=45,()=>{s.energy+=9;s.debt-=3}],
['Bevölkerungswachstum','Die Stadt gilt als Zukunftsstandort.',()=>s.happiness>=72,()=>{s.population+=900;s.money+=90000}],
['Börsenpanik','Gerüchte über Zeitrisse erschüttern die Märkte.',()=>s.debt>=60,()=>{s.money-=280000;s.economy-=8}],
['Paradoxon','Ein ganzer Straßenzug verschwindet aus den Archiven.',()=>s.debt>=78,()=>{s.money-=350000;s.population-=700;s.stability-=10}]
];
const $=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const money=v=>new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(v);
function normalize(){s.debt=clamp(s.debt,0,100);s.happiness=clamp(s.happiness,0,100);s.economy=clamp(s.economy,0,100);s.research=clamp(s.research,0,100);s.energy=clamp(s.energy,0,100);s.stability=clamp(s.stability,0,100);s.population=Math.max(0,s.population)}
function apply(e){for(const[k,v]of Object.entries(e))s[k]+=v;normalize()}
function renderActions(){const picks=[...A].sort(()=>Math.random()-.5).slice(0,3);$('actions').innerHTML='';picks.forEach(a=>{const b=document.createElement('button');b.type='button';b.className='action';b.innerHTML=`<span class="icon">${a.icon}</span><h3>${a.title}</h3><p>${a.text}</p><div class="effects">${a.l.map(x=>`<span>${x}</span>`).join('')}</div>`;b.addEventListener('click',()=>turn(a));$('actions').appendChild(b)})}
function event(){const p=E.filter(x=>x[2]());if(!p.length||Math.random()>.72){$('eventTitle').textContent='Ruhiges Jahr';$('eventText').textContent='Keine außergewöhnlichen Ereignisse.';return}const x=p[Math.floor(Math.random()*p.length)];x[3]();normalize();$('eventTitle').textContent=x[0];$('eventText').textContent=x[1]}
function status(){if(s.debt<20)return['Die Zukunft ist stabil','Deine Entscheidungen haben kaum Auswirkungen.'];if(s.debt<40)return['Erste Spannungen','Kleine Abweichungen tauchen in Märkten und Erinnerungen auf.'];if(s.debt<60)return['Die Zeitlinie wird instabil','Risiken und Widersprüche nehmen zu.'];if(s.debt<80)return['Schwere Zeitkrise','Märkte und Infrastruktur geraten unter Druck.'];return['Kollaps steht bevor','Jede weitere Schuld kann die Simulation beenden.']}
function advice(){if(s.money<0)return'Deine Stadt ist überschuldet. Investiere gezielt.';if(s.debt>70)return'Repariere sofort die Zeitlinie.';if(s.happiness<40)return'Die Bevölkerung verliert Vertrauen.';if(s.energy<35)return'Ohne Energie bricht die Wirtschaft ein.';return'Halte Vermögen, Zufriedenheit und Zeitschuld im Gleichgewicht.'}
function update(){const[t,x]=status();$('year').textContent=s.year;$('round').textContent=Math.min(s.round,s.max);$('money').textContent=money(s.money);$('population').textContent=s.population.toLocaleString('de-DE');$('happiness').textContent=Math.round(s.happiness)+' %';$('debt').textContent=Math.round(s.debt)+' %';$('economy').textContent=Math.round(s.economy);$('debtTitle').textContent=t;$('debtText').textContent=x;$('debtPercent').textContent=Math.round(s.debt)+' %';$('debtBar').style.width=s.debt+'%';$('advice').textContent=advice()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s));$('continueGame').classList.remove('hidden');return true}catch(e){console.warn('Speichern nicht möglich:',e);return false}}
function turn(a){apply(a.e);s.money+=Math.round(s.population*14+s.economy*5200);event();s.year+=2;s.round++;s.happiness-=Math.round(s.debt/35);s.stability-=Math.round(s.debt/40);normalize();save();update();if(s.debt>=100||s.population<=0||s.round>s.max)finish();else renderActions()}
function start(useSave=false){if(!useSave){s=fresh();save()}$('start').classList.add('hidden');$('end').classList.add('hidden');$('game').classList.remove('hidden');$('eventTitle').textContent='Die Stadt wartet';$('eventText').textContent='Triff deine nächste Entscheidung.';update();renderActions()}
function scoreGame(){return Math.max(0,Math.round(s.money/25000+s.population/120+s.happiness*4+s.economy*4+s.research*2+s.stability*3-s.debt*6))}
function finish(){const score=scoreGame();let title='Eine schwierige Zukunft',text='Deine Stadt überlebt, aber die Zeitlinie trägt Schäden.';if(s.debt>=100){title='Die Zeitlinie ist kollabiert';text='Du hast zu viele Ressourcen aus der Zukunft entnommen.'}else if(score>1300&&s.debt<35){title='Meister der Zeit';text='Du hast Wohlstand aufgebaut und die Zukunft geschützt.'}else if(score>900){title='Stabiles Zeitimperium';text='Deine Stadt ist erfolgreich, einige Risiken bleiben.'}else if(s.happiness<30){title='Aufstand in der Gegenwart';text='Wirtschaftliche Erfolge konnten den Vertrauensverlust nicht ausgleichen.'}$('game').classList.add('hidden');$('end').classList.remove('hidden');$('endTitle').textContent=title;$('endText').textContent=text;$('score').innerHTML=`<strong>Endpunktzahl: ${score}</strong><br>Vermögen: ${money(s.money)}<br>Bevölkerung: ${s.population.toLocaleString('de-DE')}<br>Zufriedenheit: ${Math.round(s.happiness)} %<br>Zeitschuld: ${Math.round(s.debt)} %`;try{localStorage.removeItem(KEY)}catch(e){}}
function showHelp(lang){$('helpDe').classList.toggle('hidden',lang!=='de');$('helpEn').classList.toggle('hidden',lang!=='en');$('tabDe').classList.toggle('active',lang==='de');$('tabEn').classList.toggle('active',lang==='en')}
$('newGame').addEventListener('click',()=>start(false));
$('continueGame').addEventListener('click',()=>{try{const raw=localStorage.getItem(KEY);if(!raw)return start(false);s={...fresh(),...JSON.parse(raw)};normalize();start(true)}catch(e){start(false)}});
$('save').addEventListener('click',()=>{const ok=save();$('eventTitle').textContent=ok?'Spiel gespeichert':'Speichern nicht möglich';$('eventText').textContent=ok?'Der Fortschritt wurde lokal gespeichert.':'Der Browser blockiert lokale Speicherung.'});
$('restart').addEventListener('click',()=>{try{localStorage.removeItem(KEY)}catch(e){}start(false)});
$('again').addEventListener('click',()=>start(false));
const d=$('dialog');$('help').addEventListener('click',()=>{showHelp('de');d.showModal()});$('close').addEventListener('click',()=>d.close());$('tabDe').addEventListener('click',()=>showHelp('de'));$('tabEn').addEventListener('click',()=>showHelp('en'));
const cd=$('copyrightDialog');$('copyrightInfo').addEventListener('click',()=>cd.showModal());$('closeCopyright').addEventListener('click',()=>cd.close());
try{if(localStorage.getItem(KEY))$('continueGame').classList.remove('hidden')}catch(e){}
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(err=>console.warn('Service Worker:',err)))}
