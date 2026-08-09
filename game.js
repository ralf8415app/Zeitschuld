
const SAVE='zeitschuld-v3-save',RANK='zeitschuld-v3-ranking';
const phases=[
'Der neue Bürgermeister','Wirtschaftswachstum','Soziale Spannungen','Energiezeitalter','Digitale Stadt',
'Finanzkrise','Zeittechnologie','Internationale Macht','Zeitlinienkonflikt','Das Vermächtnis'
];
const base=()=>({level:1,year:2040,budget:900,debt:24,debtLimit:80,approval:62,timeDebt:0,population:115000,economy:52,social:58,research:25,environment:55,income:640,mandatory:510,score:0,history:[],flags:{},electionWins:0,lastTimeDebts:[0]});
let s=base();
const rivals=[
{name:'Technopolis',style:'tech',dev:58,economy:66,debt:42,approval:56,timeDebt:18},
{name:'Greenhaven',style:'green',dev:54,economy:51,debt:20,approval:72,timeDebt:4},
{name:'Nova City',style:'growth',dev:61,economy:71,debt:55,approval:51,timeDebt:31},
{name:'Altstadt',style:'safe',dev:48,economy:45,debt:12,approval:68,timeDebt:2}
];
const $=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const eur=n=>new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n*1e6).replace('000.000','Mio.');
function phase(){return phases[Math.min(9,Math.floor((s.level-1)/10))]}
function debtRoom(){return Math.max(0,s.debtLimit-s.debt)}
function forecastTimeDebt(){
  let arr=s.lastTimeDebts.slice(-8); if(arr.length<2)return Math.round(s.timeDebt+((100-s.level)*0.35));
  let trend=(arr[arr.length-1]-arr[0])/(arr.length-1);
  return clamp(Math.round(s.timeDebt+trend*(100-s.level)),0,100);
}
function cityDevelopment(){return Math.round((s.economy+s.social+s.research+s.environment+(100-s.debt)+(100-s.timeDebt))/6)}
function buildCity(targetId){
 const box=$(targetId); box.innerHTML='';
 const count=8+Math.round(cityDevelopment()/12);
 for(let i=0;i<count;i++){let el=document.createElement('i');let h=28+((i*13+s.level*3+s.economy)%48);el.style.setProperty('--h',h+'%');box.appendChild(el)}
}
function updateCityFx(){
 const rifts=document.querySelectorAll('.time-rift');rifts.forEach(x=>x.style.display=s.timeDebt>=38?'block':'none');
 $('protest').style.display=s.approval<38?'block':'none';
}
function normalize(){
 ['debt','approval','timeDebt','economy','social','research','environment'].forEach(k=>s[k]=clamp(s[k],0,100));
 s.budget=Math.max(-500,s.budget);s.population=Math.max(1000,s.population)
}
const laws=[
['Haushaltsausgleich','Mehrjährige Defizite erhöhen Aufsichts- und Abwahlrisiko.'],
['Vergaberecht','Große Projekte brauchen ein transparentes Verfahren.'],
['Umweltprüfung','Großprojekte dürfen Umweltfolgen nicht ignorieren.'],
['Datenschutz','Digitale Überwachung darf nicht grenzenlos ausgeweitet werden.'],
['Kommunale Pflichtaufgaben','Schulen, Sicherheit und Grundversorgung können nicht auf null gekürzt werden.']
];
function generatedEvent(){
 let p=Math.floor((s.level-1)/10),mod=s.level%10;
 const pools=[
  [
   ['Erstes Haushaltsloch','Die Verwaltung meldet höhere Pflichtausgaben als erwartet.',['Ausgaben kürzen','Wachstum fördern','Kredit aufnehmen','Gebühren erhöhen']],
   ['Sanierungsstau','Brücken und Schulen brauchen Investitionen.',['Sofort sanieren','Nur kritische Schäden','Privatpartner suchen','Vertagen']]
  ],
  [
   ['Großinvestor klopft an','Ein Technologiekonzern erwägt 8.000 neue Arbeitsplätze.',['Steuerbonus geben','Infrastruktur zusagen','Keine Sonderbehandlung','Forschungsdeal anbieten']],
   ['Wohnungsboom','Die Stadt wächst schneller als der Wohnungsbau.',['Wohnungsbauprogramm','Markt entscheiden lassen','Sozialquote erhöhen','Umland anbinden']]
  ],
  [
   ['Integrationsdruck','Zuzug und knapper Wohnraum belasten Schulen und Verwaltung.',['Integration ausbauen','Unterkünfte erweitern','Wohnungsbau beschleunigen','Verwaltung aufstocken']],
   ['Proteste','Mehrere Gruppen demonstrieren gegen deine Politik.',['Bürgerdialog','Kurs halten','Sozialpaket','Sicherheitskonzept']]
  ],
  [
   ['Energiekrise','Preise steigen und Betriebe warnen vor Produktionsstopps.',['Fusionsforschung','Erneuerbare ausbauen','Energie aus Zukunft holen','Verbrauch senken']],
   ['Netzausbau','Das Stromnetz stößt an Grenzen.',['Netz modernisieren','Speicher fördern','Großverbraucher begrenzen','Privat investieren lassen']]
  ],
  [
   ['KI-Verwaltung','Eine KI könnte Genehmigungen massiv beschleunigen.',['KI einführen','Pilotprojekt','Ablehnen','Datenplattform bauen']],
   ['Smart-City-Kameras','Sicherheit oder Datenschutz?',['Begrenzt einführen','Flächendeckend','Ablehnen','Bürgerentscheid']]
  ],
  [
   ['Schuldengrenze unter Druck','Zinsen steigen und dein Kreditspielraum schrumpft.',['Sparpaket','Steuern erhöhen','Investitionen strecken','Notlagenbeschluss']],
   ['Rezession','Steuereinnahmen brechen ein.',['Konjunkturprogramm','Haushalt konsolidieren','Unternehmen entlasten','Zukunftskapital']]
  ],
  [
   ['Zeitlabor','Forscher können erstmals Ressourcen aus 2080 übertragen.',['Projekt starten','Klein testen','Verbieten','Privat lizenzieren']],
   ['Zeitparadoxon','Daten aus zwei Zukunftsversionen widersprechen sich.',['Zeitlinie stabilisieren','Risiko akzeptieren','Daten nutzen','Projekt stoppen']]
  ],
  [
   ['Technologieexport','Andere Städte wollen deine Zeittechnik kaufen.',['Exportieren','Nur Lizenzen','Ablehnen','Geheimabkommen']],
   ['Städtebündnis','Rivalen schlagen gemeinsame Infrastruktur vor.',['Beitreten','Bedingungen stellen','Ablehnen','Eigenes Bündnis']]
  ],
  [
   ['Alternative Zeitlinie','Eine zweite Version deiner Stadt erscheint in den Messdaten.',['Kontakt herstellen','Abschotten','Technologie tauschen','Zeitlinie löschen']],
   ['Zukunft warnt dich','Eine Delegation aus 2096 fordert weniger Eingriffe.',['Nachgeben','Verhandeln','Ignorieren','Noch mehr entnehmen']]
  ],
  [
   ['Letzte Amtsperiode','Die Bevölkerung bewertet dein Vermächtnis.',['Schulden tilgen','Großprojekt vollenden','Sozialpakt','Zeitlinie heilen']],
   ['Finale Entscheidung','Welche Stadt hinterlässt du?',['Wohlstand maximieren','Stabilität sichern','Zeittechnik vollenden','Bürgerwohl priorisieren']]
  ]
 ];
 let src=pools[p][mod%2]; return {title:src[0],text:src[1],opts:src[2],p}
}
function effectFor(label,p,i){
 let e={budget:0,debt:0,approval:0,timeDebt:0,economy:0,social:0,research:0,environment:0,population:0};
 const l=label.toLowerCase();
 if(l.includes('kredit')||l.includes('zukunftskapital')){e.budget+=260;e.debt+=12;e.approval+=2;e.economy+=6;if(l.includes('zukunft'))e.timeDebt+=9}
 if(l.includes('sparen')||l.includes('kürzen')||l.includes('strecken')){e.budget+=120;e.debt-=6;e.approval-=7;e.social-=5}
 if(l.includes('steuer')||l.includes('gebühren')){e.budget+=95;e.approval-=5;e.economy-=2}
 if(l.includes('integration')||l.includes('sozial')||l.includes('bürgerwohl')||l.includes('dialog')){e.budget-=95;e.social+=10;e.approval+=8;e.population+=800}
 if(l.includes('wohnung')||l.includes('sanier')||l.includes('infrastruktur')||l.includes('netz')){e.budget-=130;e.economy+=5;e.social+=5;e.approval+=4;e.debt+=4}
 if(l.includes('forschung')||l.includes('ki')||l.includes('technologie')||l.includes('daten')){e.budget-=110;e.research+=11;e.economy+=6;e.approval+=1}
 if(l.includes('erneuer')||l.includes('umwelt')||l.includes('verbrauch')){e.budget-=85;e.environment+=10;e.approval+=4;e.economy-=1}
 if(l.includes('zeit')||l.includes('2080')||l.includes('paradoxon')||l.includes('entnehmen')||l.includes('kontakt')){e.timeDebt+= i===0?6:10;e.research+=8;e.economy+=7;e.approval-=2}
 if(l.includes('heilen')||l.includes('stabilis')){e.budget-=140;e.timeDebt-=14;e.approval+=7;e.research+=3}
 if(l.includes('tilgen')){e.budget-=160;e.debt-=14;e.approval+=3}
 if(l.includes('markt entscheiden')||l.includes('keine sonder')||l.includes('ablehnen')||l.includes('verbieten')){e.budget+=20;e.debt-=2;e.approval+=1}
 if(l.includes('sicherheit')||l.includes('kameras')){e.budget-=70;e.approval+=1;e.social-=2}
 if(l.includes('notlagenbeschluss')){e.budget+=320;e.debt+=16;e.approval-=1;s.flags.emergency=true}
 if(l.includes('privat')){e.budget+=80;e.economy+=5;e.approval-=2}
 if(l.includes('großprojekt')||l.includes('wohlstand maximieren')){e.budget-=190;e.debt+=8;e.economy+=12;e.approval+=3}
 if(l.includes('stabilität sichern')){e.budget-=110;e.debt-=8;e.timeDebt-=8;e.social+=6}
 if(Object.values(e).every(v=>v===0)){e.budget-=50+15*i;e.approval+=2-i;e.economy+=3+i}
 return e
}
function renderEvent(){
 const ev=generatedEvent();$('eventKicker').textContent=`LEVEL ${s.level} · ${phase().toUpperCase()}`;$('eventTitle').textContent=ev.title;$('eventText').textContent=ev.text;
 const law=laws[s.level%laws.length];$('lawBox').classList.toggle('hidden',s.level<6);$('lawBox').innerHTML=`⚖️ <b>${law[0]}</b><br>${law[1]}`;
 $('choices').innerHTML='';
 ev.opts.forEach((o,i)=>{
   const effect=effectFor(o,ev.p,i),needsCredit=effect.debt>0,locked=(s.debt>=s.debtLimit && needsCredit && !o.toLowerCase().includes('notlagen'));
   const b=document.createElement('button');b.className='choice'+(locked?' locked':'');
   b.innerHTML=`<strong>${o}</strong><small>${locked?'🔒 Schuldengrenze verhindert diese Option.':preview(effect)}</small>`;
   if(!locked)b.onclick=()=>choose(o,effect);
   $('choices').appendChild(b)
 })
}
function preview(e){
 let out=[]; if(e.budget)out.push(`Budget ${e.budget>0?'+':''}${e.budget} Mio.`);if(e.debt)out.push(`Schulden ${e.debt>0?'+':''}${e.debt}%`);if(e.approval)out.push(`Zustimmung ${e.approval>0?'+':''}${e.approval}`);if(e.timeDebt)out.push(`Zeitschuld ${e.timeDebt>0?'+':''}${e.timeDebt}%`);if(e.economy)out.push(`Wirtschaft ${e.economy>0?'+':''}${e.economy}`);return out.join(' · ')
}
function yearly(){
 let growth=Math.round((s.economy-50)*1.8);s.income=clamp(590+growth,350,950);s.mandatory=clamp(500+Math.round((s.population-115000)/3500),430,800);
 s.budget+=Math.round((s.income-s.mandatory)/10);if(s.budget<0){s.debt+=3;s.approval-=2}
 s.population+=Math.round((s.social+s.economy-90)*35);
}
function choose(label,e){
 Object.entries(e).forEach(([k,v])=>s[k]+=v); yearly();normalize();s.score+=Math.max(0,10+e.economy+e.social+e.research+e.environment-e.debt-e.timeDebt);
 s.history.push({level:s.level,label,timeDebt:s.timeDebt,approval:s.approval});s.lastTimeDebts.push(s.timeDebt); if(s.lastTimeDebts.length>12)s.lastTimeDebts.shift();
 advanceRivals();save();showIntermission(label)
}
function advanceRivals(){
 rivals.forEach((r,idx)=>{
   let factor=1+(s.level/130);r.economy=clamp(r.economy+(idx===0?1.0:idx===2?1.2:.4)*factor,0,100);
   r.debt=clamp(r.debt+(idx===2?1.0:idx===1?-.2:.3),0,100);r.approval=clamp(r.approval+(Math.random()*3-1.4),20,90);
   r.timeDebt=clamp(r.timeDebt+(idx===0?.5:idx===2?.9:idx===1?.05:.1),0,100);r.dev=Math.round((r.economy+(100-r.debt)+r.approval+(100-r.timeDebt))/4)
 })
}
function electionCheck(){
 if(s.level%20!==0)return true;
 let chance=clamp(s.approval+(s.economy-50)*.25-(s.debt-50)*.12-s.timeDebt*.08,5,95);
 let win=chance>=50; if(win){s.electionWins++;s.approval+=3;return true} return false
}
function showIntermission(label){
 $('gameScreen').classList.add('hidden');$('intermission').classList.remove('hidden');$('interTitle').textContent=`Folgen von „${label}“`;
 buildCity('interBuildings');updateCityFx();$('interApproval').textContent=Math.round(s.approval)+' %';$('interEconomy').textContent=Math.round(s.economy);$('interDebt').textContent=Math.round(s.debt)+' %';$('interTimeDebt').textContent=Math.round(s.timeDebt)+' %';
 let f=forecastTimeDebt();$('interForecast').textContent=`Wenn sich dein Kurs ähnlich fortsetzt, liegt die Zeitschuld am Ende voraussichtlich bei etwa ${f} %. Prognosesicherheit: ${Math.max(45,82-s.timeDebt/2).toFixed(0)} %.`;
 $('nextLevelLabel').textContent=Math.min(100,s.level+1)
}
function next(){
 if(s.approval<25){end('Vorzeitig abgesetzt','Die politische Unterstützung ist kollabiert. Die Bevölkerung und der Rat haben deine Amtszeit beendet.');return}
 if(!electionCheck()){end('Wahl verloren',`Du hast die Bürgermeisterwahl bei Level ${s.level} verloren.`);return}
 if(s.level>=100){end('100 Level geschafft','Du hast deine vollständige Amtszeit überstanden und eine langfristige Stadtentwicklung geprägt.');return}
 s.level++;s.year++;$('intermission').classList.add('hidden');$('gameScreen').classList.remove('hidden');update();renderEvent();
 if([10,25,50,75,90].includes(s.level))openCompare()
}
function score(){
 return Math.round(s.score+cityDevelopment()*8+s.approval*4+s.economy*5+(100-s.debt)*3+(100-s.timeDebt)*5+s.electionWins*150)
}
function rankName(){
 if(s.timeDebt>=95)return'Zeitlinien-Zerstörer';if(s.timeDebt>=75)return'Paradoxon-Verursacher';if(s.timeDebt>=55)return'Zeit-Schuldner';if(score()>1800&&s.timeDebt<15)return'Chronos-Legende';if(score()>1400&&s.timeDebt<30)return'Meister der Zeit';if(score()>1000)return'Architekt der Zukunft';return'Zeitstratege'
}
function end(title,text){
 $('gameScreen').classList.add('hidden');$('intermission').classList.add('hidden');$('endScreen').classList.remove('hidden');$('endTitle').textContent=title;$('endText').textContent=text;
 let sc=score(),rn=rankName();$('endScore').innerHTML=`<b>${rn}</b><br>Punkte: ${sc}<br>Zeitschuld: ${Math.round(s.timeDebt)} %<br>Schulden: ${Math.round(s.debt)} %<br>Zustimmung: ${Math.round(s.approval)} %<br>Erreichtes Level: ${s.level}`;
 let list=JSON.parse(localStorage.getItem(RANK)||'[]');list.push({score:sc,timeDebt:Math.round(s.timeDebt),level:s.level,end:rn});list.sort((a,b)=>b.score-a.score||a.timeDebt-b.timeDebt);list=list.slice(0,10);localStorage.setItem(RANK,JSON.stringify(list));localStorage.removeItem(SAVE);renderRanking(list)
}
function renderRanking(list=JSON.parse(localStorage.getItem(RANK)||'[]')){
 $('rankingBody').innerHTML=list.map((r,i)=>`<tr><td>${i+1}</td><td>${r.score}</td><td>${r.timeDebt}%</td><td>${r.level}</td><td>${r.end}</td></tr>`).join('')||'<tr><td colspan="5">Noch keine Ergebnisse</td></tr>'
}
function openCompare(){
 $('gameScreen').classList.add('hidden');$('compareScreen').classList.remove('hidden');
 let me={name:'Deine Stadt',dev:cityDevelopment(),economy:Math.round(s.economy),debt:Math.round(s.debt),approval:Math.round(s.approval),timeDebt:Math.round(s.timeDebt),me:true};
 let rows=[me,...rivals].sort((a,b)=>b.dev-a.dev);$('compareBody').innerHTML=rows.map((r,i)=>`<tr><td>${i+1}</td><td>${r.me?'<b>'+r.name+'</b>':r.name}</td><td>${r.dev}</td><td>${Math.round(r.economy)}</td><td>${Math.round(r.debt)}%</td><td>${Math.round(r.approval)}%</td><td>${Math.round(r.timeDebt)}%</td></tr>`).join('');
 let pos=rows.findIndex(r=>r.me)+1;$('compareVerdict').innerHTML=`<b>Gesamtrang ${pos} von ${rows.length}</b><br>${pos<=2?'Deine Stadt entwickelt sich überdurchschnittlich.':'Du liegst hinter mehreren Rivalen. Prüfe Wirtschaft, Schulden und Zeitschuld.'}<br>Prognose Zeitschuld Level 100: <b>${forecastTimeDebt()} %</b>`;
}
function closeCompare(){$('compareScreen').classList.add('hidden');$('gameScreen').classList.remove('hidden')}
function miniCompare(){
 let all=[{name:'Du',dev:cityDevelopment()},...rivals.map(r=>({name:r.name,dev:r.dev}))].sort((a,b)=>b.dev-a.dev);$('miniCompare').innerHTML=all.slice(0,3).map((r,i)=>`<p>${i+1}. <b>${r.name}</b> · Entwicklung ${r.dev}</p>`).join('')
}
function update(){
 $('levelV').textContent=`${s.level} / 100`;$('yearV').textContent=s.year;$('budgetV').textContent=Math.round(s.budget)+' Mio. €';$('debtV').textContent=Math.round(s.debt)+' %';$('approvalV').textContent=Math.round(s.approval)+' %';$('timeDebtV').textContent=Math.round(s.timeDebt)+' %';
 $('popV').textContent=s.population.toLocaleString('de-DE');$('economyV').textContent=Math.round(s.economy);$('socialV').textContent=Math.round(s.social);$('researchV').textContent=Math.round(s.research);$('environmentV').textContent=Math.round(s.environment);$('phaseBadge').textContent=phase();$('cityStatusTitle').textContent=cityDevelopment()>70?'Wachsende Zukunftsstadt':cityDevelopment()>55?'Stabile Stadtentwicklung':'Stadt unter Druck';
 $('debtLimitText').textContent=`${Math.round(s.debt)} / ${s.debtLimit} %`;$('debtBar').style.width=Math.min(100,s.debt/s.debtLimit*100)+'%';$('incomeV').textContent=Math.round(s.income)+' Mio.';$('mandatoryV').textContent=Math.round(s.mandatory)+' Mio.';$('creditRoomV').textContent=Math.round(debtRoom())+' %-Punkte';$('brakeWarning').classList.toggle('hidden',s.debt<s.debtLimit);
 $('approvalText').textContent=Math.round(s.approval)+' %';$('approvalBar').style.width=s.approval+'%';$('electionForecast').textContent=s.approval>=60?'Wiederwahl derzeit wahrscheinlich.':s.approval>=42?'Wahl ist offen.':'⚠ Amtsverlust bei nächster Wahl wahrscheinlich.';
 let f=forecastTimeDebt();$('forecastDebt').textContent=f+' %';$('forecastText').textContent=f<30?'Zeitlinie voraussichtlich stabil.':f<60?'Erhöhtes Risiko – Kurs beobachten.':f<85?'Hohe Gefahr eines Zeitkonflikts.':'Kollaps der Zeitlinie wahrscheinlich.';
 buildCity('buildings');updateCityFx();miniCompare();save()
}
function save(){localStorage.setItem(SAVE,JSON.stringify(s));$('continueBtn').classList.remove('hidden')}
function start(load=false){
 if(!load)s=base();$('startScreen').classList.add('hidden');$('endScreen').classList.add('hidden');$('gameScreen').classList.remove('hidden');update();renderEvent()
}
$('newBtn').onclick=()=>start(false);$('continueBtn').onclick=()=>{try{s={...base(),...JSON.parse(localStorage.getItem(SAVE))};start(true)}catch{start(false)}};$('nextBtn').onclick=next;$('compareBtn').onclick=openCompare;$('closeCompare').onclick=closeCompare;$('againBtn').onclick=()=>start(false);
$('rankingBtn').onclick=()=>{renderRanking();$('startScreen').classList.add('hidden');$('gameScreen').classList.add('hidden');$('endScreen').classList.remove('hidden');$('endTitle').textContent='Lokale Rangliste';$('endText').textContent='Deine besten Ergebnisse auf diesem Gerät.';$('endScore').innerHTML='Sortiert nach Punkten, bei Gleichstand nach niedriger Zeitschuld.'};
const gd=$('guideDialog');$('guideBtn').onclick=()=>gd.showModal();$('guideClose').onclick=()=>gd.close();$('deTab').onclick=()=>{$('guideDE').classList.remove('hidden');$('guideEN').classList.add('hidden')};$('enTab').onclick=()=>{$('guideDE').classList.add('hidden');$('guideEN').classList.remove('hidden')};
if(localStorage.getItem(SAVE))$('continueBtn').classList.remove('hidden');renderRanking();buildCity('buildings');if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
