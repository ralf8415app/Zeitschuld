const SAVE='zs-v4-save', RANK='zs-v4-rank';
const sectorMeta={
 housing:['Wohnen','🏠'],commerce:['Gewerbe','🏪'],industry:['Industrie','🏭'],education:['Bildung','🏫'],
 health:['Gesundheit','🏥'],energy:['Energie','⚡'],transport:['Verkehr','🚇'],digital:['Digital','💻'],
 security:['Sicherheit','🚓'],integration:['Integration','🤝'],environment:['Umwelt','🌳'],culture:['Kultur','🎭'],
 research:['Forschung','🔬'],time:['Zeittech','🌀']
};
const fresh=()=>({level:1,year:2040,budget:900,debt:24,debtLimit:80,approval:62,timeDebt:0,economy:52,social:58,population:115000,night:false,gameMinutes:360,gameDay:1,timeSpeed:3,autoTime:true,weather:'clear',temperature:18,disasterCooldown:0,damage:0,rebuildStage:0,rebuildType:'',
 income:640,mandatory:510,sectors:{housing:38,commerce:40,industry:42,education:35,health:37,energy:45,transport:36,digital:25,security:40,integration:30,environment:48,culture:32,research:24,time:0},
 flags:{},seen:[],history:[],lastTD:[0],score:0,electionWins:0,view:'normal'});
let s=fresh();
const $=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rivals=[
{name:'Technopolis',economy:72,social:48,debt:52,approval:53,timeDebt:28,dev:62},
{name:'Greenhaven',economy:54,social:76,debt:20,approval:74,timeDebt:5,dev:65},
{name:'Nova City',economy:78,social:52,debt:64,approval:49,timeDebt:45,dev:60},
{name:'Altstadt',economy:47,social:66,debt:15,approval:69,timeDebt:3,dev:57}
];
const laws=[
['Haushaltsrecht','Große neue Ausgaben brauchen Deckung oder einen zulässigen Kreditweg.'],
['Vergaberecht','Große Bauprojekte dürfen nicht beliebig an einzelne Unternehmen vergeben werden.'],
['Umweltprüfung','Industrie-, Energie- und Verkehrsprojekte müssen Umweltfolgen berücksichtigen.'],
['Datenschutz','Digitale Stadttechnik darf Bürgerdaten nicht unbegrenzt auswerten.'],
['Pflichtversorgung','Schulen, Gesundheit, Sicherheit und Grundversorgung können nicht vollständig gestrichen werden.']
];
const chains=[
{id:'housing_shortage',sector:'housing',min:0,title:'Wohnungsnot verschärft sich',text:'Mieten steigen, Familien ziehen ins Umland und Unternehmen finden weniger Fachkräfte.',choices:[
 ['Kommunalen Wohnungsbau starten',{budget:-120,debt:5,approval:6,sectors:{housing:13,social:4}}],
 ['Dichte Hochhauszonen ausweisen',{budget:-45,economy:5,approval:-2,sectors:{housing:10,commerce:3}}],
 ['Genossenschaften fördern',{budget:-70,approval:5,sectors:{housing:8,integration:4,culture:2}}],
 ['Bauland teuer verkaufen',{budget:95,approval:-7,economy:3,sectors:{housing:3}}]
]},
{id:'industrial_park',sector:'industry',min:35,title:'Neuer Industriepark',text:'Ein Hersteller will ein großes Werk errichten. Arbeitsplätze, Verkehr und Umwelt stehen gegeneinander.',choices:[
 ['Industriepark genehmigen',{budget:80,economy:10,approval:1,sectors:{industry:13,transport:-3,environment:-6}}],
 ['Grünen Industriepark verlangen',{budget:-80,economy:6,approval:5,sectors:{industry:8,energy:7,environment:5}}],
 ['Projekt ablehnen',{approval:2,economy:-4,sectors:{environment:4}}],
 ['Beteiligung der Stadt',{budget:-150,debt:7,economy:12,sectors:{industry:10,research:4}}]
]},
{id:'hospital',sector:'health',min:30,title:'Klinikum am Limit',text:'Die Bevölkerung wächst schneller als die medizinische Versorgung.',choices:[
 ['Neues Klinikum bauen',{budget:-160,debt:6,approval:8,sectors:{health:15,housing:1}}],
 ['Bestehendes Klinikum erweitern',{budget:-90,approval:5,sectors:{health:10}}],
 ['Digitale Versorgung ausbauen',{budget:-65,approval:3,sectors:{health:7,digital:6}}],
 ['Privaten Betreiber zulassen',{budget:35,approval:-3,economy:3,sectors:{health:5}}]
]},
{id:'education_campus',sector:'education',min:35,title:'Bildungscampus 2050',text:'Schulen, Berufsausbildung und Universität konkurrieren um Flächen und Geld.',choices:[
 ['Universitätscampus bauen',{budget:-140,debt:5,approval:5,economy:4,sectors:{education:10,research:10,housing:1}}],
 ['Berufsschulen priorisieren',{budget:-85,economy:6,approval:4,sectors:{education:9,industry:4}}],
 ['Schulen sanieren',{budget:-80,approval:7,sectors:{education:8,social:3}}],
 ['Bildungsbudget einfrieren',{budget:65,approval:-8,sectors:{education:-4}}]
]},
{id:'transit',sector:'transport',min:32,title:'Mobilität kollabiert',text:'Staus, überfüllte Busse und Pendlerfrust bremsen die Stadt.',choices:[
 ['U-Bahn bauen',{budget:-190,debt:8,approval:7,economy:6,sectors:{transport:15,housing:2,environment:4}}],
 ['Straßenbahnnetz erweitern',{budget:-110,approval:6,sectors:{transport:11,environment:5}}],
 ['Autobahnzubringer bauen',{budget:-100,economy:6,approval:1,sectors:{transport:9,environment:-5}}],
 ['City-Maut einführen',{budget:80,approval:-5,sectors:{transport:5,environment:4}}]
]},
{id:'energy_grid',sector:'energy',min:38,title:'Energieversorgung der nächsten Generation',text:'Neue Rechenzentren und Industrie treiben den Strombedarf hoch.',choices:[
 ['Fusionsreaktor erforschen',{budget:-150,debt:5,economy:5,sectors:{energy:8,research:12,time:2}}],
 ['Solar- und Speicherquartiere',{budget:-100,approval:6,sectors:{energy:10,environment:9,housing:2}}],
 ['Gasreserve verlängern',{budget:-45,economy:2,sectors:{energy:6,environment:-6}}],
 ['Energie aus der Zukunft holen',{budget:90,timeDebt:14,economy:8,sectors:{energy:12,time:10}}]
]},
{id:'digital_city',sector:'digital',min:25,title:'Digitale Stadtplattform',text:'Verkehr, Verwaltung und Energie könnten zentral per KI gesteuert werden.',choices:[
 ['Offene Bürgerplattform',{budget:-75,approval:5,sectors:{digital:9,integration:3,culture:2}}],
 ['KI-Verwaltung vollständig einführen',{budget:-90,economy:7,approval:-2,sectors:{digital:13,research:7}}],
 ['Nur interne Digitalisierung',{budget:-45,economy:3,sectors:{digital:7}}],
 ['Daten an Konzern vergeben',{budget:75,economy:5,approval:-6,sectors:{digital:9,commerce:4}}]
]},
{id:'integration',sector:'integration',min:20,title:'Neue Einwohner brauchen Perspektiven',text:'Unterkünfte, Sprache, Schulen und Arbeitsmarkt müssen gleichzeitig funktionieren.',choices:[
 ['Dezentrale Integration ausbauen',{budget:-95,approval:4,social:6,sectors:{integration:13,housing:3,education:4}}],
 ['Große Unterkunft erweitern',{budget:-55,approval:-3,sectors:{integration:4,housing:2,security:-1}}],
 ['Arbeitsmarktprogramm starten',{budget:-65,economy:4,approval:3,sectors:{integration:9,education:4,commerce:3}}],
 ['Nur Mindestversorgung finanzieren',{budget:45,approval:-7,social:-5,sectors:{integration:-3}}]
]},
{id:'culture',sector:'culture',min:25,title:'Die Stadt verliert ihr Zentrum',text:'Innenstadt und Nachtleben verlieren Besucher. Kulturverbände fordern Investitionen.',choices:[
 ['Kulturquartier bauen',{budget:-80,approval:6,economy:3,sectors:{culture:13,commerce:5}}],
 ['Großes Stadtfestival',{budget:-35,approval:5,sectors:{culture:7,commerce:3}}],
 ['Bibliotheken und Jugendzentren',{budget:-50,approval:6,social:4,sectors:{culture:8,education:2}}],
 ['Kulturförderung kürzen',{budget:50,approval:-7,sectors:{culture:-5}}]
]},
{id:'security',sector:'security',min:30,title:'Sicherheitsdebatte',text:'Nach mehreren Vorfällen fordert die Bevölkerung sichtbare Maßnahmen.',choices:[
 ['Mehr Polizei und Prävention',{budget:-70,approval:5,sectors:{security:10,social:2}}],
 ['Sozialprävention priorisieren',{budget:-60,approval:5,social:4,sectors:{security:5,integration:4}}],
 ['KI-Kameras installieren',{budget:-55,approval:1,sectors:{security:9,digital:5}}],
 ['Keine Sondermaßnahmen',{approval:-5,sectors:{security:-2}}]
]},
{id:'greenbelt',sector:'environment',min:35,title:'Grüngürtel oder Bauflächen?',text:'Die Stadt wächst in sensible Freiräume hinein.',choices:[
 ['Grüngürtel schützen',{budget:-35,approval:5,sectors:{environment:11,housing:-2}}],
 ['Neues Wohnviertel zulassen',{budget:45,economy:3,sectors:{housing:9,environment:-7}}],
 ['Öko-Stadtteil bauen',{budget:-120,debt:4,approval:7,sectors:{housing:7,environment:9,energy:4}}],
 ['Gewerbegebiet ausweisen',{budget:70,economy:6,sectors:{commerce:8,environment:-6}}]
]},
{id:'research_breakthrough',sector:'research',min:45,title:'Forschungsdurchbruch',text:'Ein Institut kann eine Technologie entwickeln, die mehrere Stadtbereiche verändern würde.',choices:[
 ['Stadt finanziert Patent',{budget:-130,debt:5,economy:7,sectors:{research:14,digital:4}}],
 ['Lizenz mit Industrie teilen',{budget:-60,economy:10,sectors:{research:9,industry:6}}],
 ['Offene Forschung',{budget:-80,approval:5,sectors:{research:10,education:5}}],
 ['Zeitforschung ableiten',{budget:-100,timeDebt:7,sectors:{research:8,time:12}}]
]},
{id:'time_lab',sector:'time',min:8,title:'Das Chronolabor fordert Freigabe',text:'Die Forscher können eine alternative Version deiner Stadt für wenige Minuten sichtbar machen.',choices:[
 ['Versuch genehmigen',{budget:-80,timeDebt:10,economy:5,sectors:{time:14,research:6}}],
 ['Nur Simulationen erlauben',{budget:-40,timeDebt:2,sectors:{time:7,research:5}}],
 ['Projekt einfrieren',{approval:2,timeDebt:-4,sectors:{time:-2}}],
 ['Zukunftskapital übertragen',{budget:250,debt:3,timeDebt:18,economy:8,sectors:{time:16}}]
]},
{id:'commerce_center',sector:'commerce',min:35,title:'Innenstadt oder Onlinehandel?',text:'Leerstände nehmen zu, während digitale Handelsplattformen wachsen.',choices:[
 ['Innenstadtfonds',{budget:-70,approval:5,economy:4,sectors:{commerce:11,culture:4}}],
 ['Logistikzentrum bauen',{budget:-65,economy:8,sectors:{commerce:9,transport:4,environment:-3}}],
 ['Digitale Händler fördern',{budget:-45,economy:6,sectors:{commerce:7,digital:5}}],
 ['Marktbereinigung zulassen',{budget:30,approval:-4,sectors:{commerce:-2}}]
]}
];
function applyEffect(e){
 if(e.budget)s.budget+=e.budget;if(e.debt)s.debt+=e.debt;if(e.approval)s.approval+=e.approval;if(e.timeDebt)s.timeDebt+=e.timeDebt;if(e.economy)s.economy+=e.economy;if(e.social)s.social+=e.social;if(e.population)s.population+=e.population;
 if(e.sectors)for(const[k,v]of Object.entries(e.sectors))s.sectors[k]=(s.sectors[k]||0)+v;
 normalize()
}
function normalize(){
 s.debt=clamp(s.debt,0,100);s.approval=clamp(s.approval,0,100);s.timeDebt=clamp(s.timeDebt,0,100);s.economy=clamp(s.economy,0,100);s.social=clamp(s.social,0,100);s.population=Math.max(1000,s.population);
 for(const k of Object.keys(s.sectors))s.sectors[k]=clamp(s.sectors[k],0,100)
}
function phaseName(){return ['Amtsübernahme','Wachstum','Soziale Stadt','Infrastruktur','Digitale Transformation','Haushaltsdruck','Zeitforschung','Metropole','Zeitlinien','Vermächtnis'][Math.min(9,Math.floor((s.level-1)/10))]}
function cityDev(){let vals=Object.values(s.sectors);return Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*.7+(100-s.debt)*.12+(100-s.timeDebt)*.08+s.approval*.1)}
function dominantPath(){
 let a=Object.entries(s.sectors).sort((x,y)=>y[1]-x[1])[0];return sectorMeta[a[0]][0]+'-Stadt'
}
function forecastTD(){
 const a=s.lastTD.slice(-8);if(a.length<2)return clamp(Math.round(s.timeDebt+(100-s.level)*.25),0,100);
 const t=(a[a.length-1]-a[0])/(a.length-1);return clamp(Math.round(s.timeDebt+t*(100-s.level)),0,100)
}
function selectEvent(){
 let candidates=chains.filter(c=>s.sectors[c.sector]>=c.min && !s.seen.slice(-9).includes(c.id));
 // Weight toward sectors currently strong or weak, so different cities diverge.
 if(!candidates.length)candidates=chains.filter(c=>!s.seen.slice(-6).includes(c.id));
 candidates.sort((a,b)=>{
   const da=Math.abs((s.sectors[a.sector]||0)-50),db=Math.abs((s.sectors[b.sector]||0)-50);
   return db-da
 });
 const pool=candidates.slice(0,Math.min(6,candidates.length));
 return pool[Math.floor(Math.random()*pool.length)]
}
function preview(e){
 let p=[];if(e.budget)p.push(`Budget ${e.budget>0?'+':''}${e.budget} Mio.`);if(e.debt)p.push(`Schulden ${e.debt>0?'+':''}${e.debt}%`);if(e.approval)p.push(`Zustimmung ${e.approval>0?'+':''}${e.approval}`);if(e.timeDebt)p.push(`Zeitschuld ${e.timeDebt>0?'+':''}${e.timeDebt}%`);
 if(e.sectors){const m=Object.entries(e.sectors).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))[0];if(m)p.push(`${sectorMeta[m[0]][0]} ${m[1]>0?'+':''}${m[1]}`)}
 return p.join(' · ')
}
function renderEvent(){
 const ev=selectEvent();s.currentEvent=ev.id;
 $('eventKicker').textContent=`LEVEL ${s.level} · ${phaseName().toUpperCase()}`;$('eventTitle').textContent=ev.title;$('eventText').textContent=ev.text;$('pathBadge').textContent=dominantPath();
 const law=laws[s.level%laws.length];$('lawBox').classList.toggle('hidden',s.level<5);$('lawBox').innerHTML=`⚖️ <b>${law[0]}</b><br>${law[1]}`;
 $('choices').innerHTML='';
 ev.choices.forEach(([label,e],i)=>{
   const credit=(e.debt||0)>0;const locked=s.debt>=s.debtLimit&&credit&&!label.toLowerCase().includes('tilg')&&!label.toLowerCase().includes('spar');
   const b=document.createElement('button');b.className='choice'+(locked?' locked':'');
   const sector=e.sectors?Object.keys(e.sectors).sort((a,b)=>Math.abs(e.sectors[b])-Math.abs(e.sectors[a]))[0]:ev.sector;
   b.innerHTML=`<strong>${label}</strong><small>${locked?'🔒 Schuldengrenze blockiert diese Finanzierungsform.':preview(e)}</small><div class="path">Pfad: ${sectorMeta[sector][1]} ${sectorMeta[sector][0]}</div>`;
   if(!locked)b.addEventListener('click',()=>choose(label,e,ev));
   $('choices').appendChild(b)
 })
}
function yearly(){
 const productive=(s.sectors.commerce+s.sectors.industry+s.sectors.digital+s.sectors.research)/4;
 const socialNeeds=(s.population-115000)/3000;
 s.income=Math.round(560+productive*2.0+s.economy*1.2);s.mandatory=Math.round(470+socialNeeds+s.sectors.health*.35+s.sectors.education*.3+s.sectors.security*.2);
 s.budget+=Math.round((s.income-s.mandatory)/12);
 s.economy=clamp(Math.round((s.sectors.commerce+s.sectors.industry+s.sectors.digital+s.sectors.transport+s.sectors.energy)/5),0,100);
 s.social=clamp(Math.round((s.sectors.housing+s.sectors.education+s.sectors.health+s.sectors.integration+s.sectors.culture+s.sectors.environment)/6),0,100);
 const growth=Math.round((s.economy+s.social-95)*45);s.population+=growth;
 if(s.budget<0){s.debt+=3;s.approval-=2}
 if(s.sectors.housing<30&&s.population>125000)s.approval-=2;
 if(s.sectors.transport<30&&s.economy>60)s.economy-=2;
 if(s.sectors.health<28||s.sectors.education<28)s.approval-=2;
 normalize()
}
function choose(label,e,ev){
 const before=JSON.parse(JSON.stringify(s.sectors));applyEffect(e);yearly();s.seen.push(ev.id);if(s.seen.length>30)s.seen.shift();s.history.push({level:s.level,event:ev.id,label});
 s.lastTD.push(s.timeDebt);if(s.lastTD.length>12)s.lastTD.shift();s.score+=Math.max(5,cityDev()-45);advanceRivals();save();showInter(label,before)
}
function sectorChanges(before){
 let arr=Object.keys(s.sectors).map(k=>[k,s.sectors[k]-before[k]]).filter(x=>x[1]!==0).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,3);
 return arr.map(([k,v])=>`${sectorMeta[k][1]} ${sectorMeta[k][0]} ${v>0?'verbessert':'verschlechtert'} (${v>0?'+':''}${v})`).join(' · ')||'Keine großen baulichen Veränderungen.'
}
function election(){
 if(s.level%20!==0)return true;
 const chance=clamp(s.approval+(s.economy-50)*.25+(s.social-50)*.18-(s.debt-50)*.12-s.timeDebt*.08,5,95);
 if(chance>=50){s.electionWins++;s.approval=clamp(s.approval+3,0,100);return true}return false
}
function advanceRivals(){
 rivals.forEach((r,i)=>{r.economy=clamp(r.economy+(i===0?1.1:i===2?1.25:.45),0,100);r.social=clamp(r.social+(i===1?.8:.2),0,100);r.debt=clamp(r.debt+(i===2?.9:i===1?-.1:.25),0,100);r.approval=clamp(r.approval+(Math.random()*3-1.4),20,90);r.timeDebt=clamp(r.timeDebt+(i===2?.7:i===0?.35:.08),0,100);r.dev=Math.round((r.economy+r.social+(100-r.debt)+r.approval+(100-r.timeDebt))/5)})
}
function makeBuilding(type,value){
 const h=Math.max(22,Math.round(20+value*.82));
 return `<div class="iso-building type-${type}" style="--bh:${h}px"><div class="cube-top"></div><div class="cube-front"></div><div class="cube-side"></div></div>`
}
function objectHTML(kind){
 const map={
  house_small:`<div class="city-object house-small"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  house_modern:`<div class="city-object house-modern"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  apartment:`<div class="city-object apartment"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  shop:`<div class="city-object shop"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  church:`<div class="city-object church"><div class="base"></div><div class="nave"></div><div class="roof2"></div><div class="tower"></div><div class="spire"></div><div class="cross-mark">✝</div></div>`,
  townhall:`<div class="city-object townhall"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  school:`<div class="city-object school"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  hospital:`<div class="city-object hospital"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  factory:`<div class="city-object factory"><div class="base"></div><div class="wall"></div><div class="roof"></div><div class="chimney"></div><div class="smoke"></div></div>`,
  powerplant:`<div class="city-object powerplant"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  lab:`<div class="city-object lab"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  timelab:`<div class="city-object time-lab"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  station:`<div class="city-object station"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  park:`<div class="city-object park-object"><div class="tree t1"></div><div class="tree t2"></div><div class="tree t3"></div></div>`,
  firestation:`<div class="city-object firestation"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  police:`<div class="city-object police"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  mall:`<div class="city-object mall"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  stadium:`<div class="city-object stadium"><div class="ring"></div><div class="field"></div></div>`,
  cemetery:`<div class="city-object cemetery"></div>`,
  harbor:`<div class="city-object harbor"><div class="dock"></div><div class="crane"></div></div>`,
  office:`<div class="city-object office"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  villa:`<div class="city-object villa"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`,
  socialblock:`<div class="city-object socialblock"><div class="base"></div><div class="wall"></div><div class="roof"></div></div>`
 };
 return map[kind]||'';
}
function renderCity(targetId,view=s.view){
 const root=$(targetId);root.innerHTML='';root.className='iso-city'+(view==='normal'?'':` overlay-${view}`);
 const N=9,size=96,riverX=7,roadRows=[2,5,7],roadCols=[1,4];
 const special={'3,3':'townhall','2,3':'church','3,4':'shop','0,0':'villa','2,0':'mall','5,0':'office','0,4':'school','5,1':'hospital','0,8':'cemetery','5,8':'factory','6,8':'powerplant','8,8':'harbor','2,8':'stadium','5,6':'firestation','6,6':'police'};
 if(s.sectors.research>32)special['1,8']='lab';
 if(s.sectors.time>8)special['0,7']='timelab';
 if(s.sectors.transport>40)special['4,0']='station';
 if(s.sectors.integration>48)special['3,8']='socialblock';
 const houseMode=s.sectors.housing>70?'apartment':s.sectors.housing>52?'house_modern':'house_small';
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const tile=document.createElement('div');tile.className='iso-tile grass';tile.style.left=(x*size)+'px';tile.style.top=(y*size)+'px';
   const key=`${x},${y}`,river=x===riverX,rr=roadRows.includes(y),rc=roadCols.includes(x);
   if(river){tile.className='iso-tile water';if(rr)tile.innerHTML='<div class="bridge-deck"></div>'}
   else if(rr&&rc){tile.className='iso-tile cross';if(y===5)tile.innerHTML='<div class="tram-track"></div>'}
   else if(rr){tile.className='iso-tile road-h';if(y===5)tile.innerHTML='<div class="tram-track"></div>'}
   else if(rc)tile.className='iso-tile road';
   else{
     tile.classList.add('sidewalk');let kind=special[key];
     if(!kind){if(x<=2&&y<=1)kind=s.sectors.housing>58?'villa':houseMode;else if(x>=2&&x<=5&&y<=4)kind=s.sectors.commerce>50?((x+y)%2?'shop':'office'):houseMode;else if(x<=2&&y>=6)kind=s.sectors.environment>55?'park':houseMode;else if(x>=5&&y>=6)kind=s.sectors.industry>55?'factory':(s.sectors.environment>65?'park':'office');else if(x>=5&&y<=4)kind=s.sectors.health>60?'hospital':(s.sectors.digital>55?'office':houseMode);else kind=((x*3+y+s.level)%5===0&&s.sectors.commerce>45)?'shop':houseMode}
     if(kind==='park')tile.classList.add('park');tile.innerHTML=objectHTML(kind);tile.dataset.kind=kind;
   }
   if((rr||rc)&&(x+y)%3===0){const l=document.createElement('div');l.className='streetlight';l.style.left='16px';l.style.top='18px';tile.appendChild(l)}
   if(s.damage>0 && !rr && !rc && !river && ((x*7+y*11+s.level)%100)<s.damage*.32)tile.classList.add('damage-tile');root.appendChild(tile)
 }
 [['Altstadt',220,220],['Wohnviertel',40,70],['City',320,110],['Klinikviertel',540,95],['Grüngürtel',40,630],['Industriehafen',610,650]].forEach(([txt,l,t])=>{const d=document.createElement('div');d.className='district-label';d.textContent=txt;d.style.left=l+'px';d.style.top=t+'px';root.appendChild(d)});
 if(s.damage>15){for(let i=0;i<3;i++){const c=document.createElement('div');c.className='crane-build';c.style.left=(180+i*170)+'px';c.style.top=(180+i*120)+'px';root.appendChild(c)}}if(s.timeDebt>=35){const g=document.createElement('div');g.className='time-glitch';root.appendChild(g)}
 if(targetId==='isoCity'){['',' blue',' yellow'].forEach(c=>{const el=document.createElement('div');el.className='car'+c;root.appendChild(el)});['',' p2',' p3'].forEach(c=>{const el=document.createElement('div');el.className='person'+c;root.appendChild(el)});if(s.sectors.transport>35){const b=document.createElement('div');b.className='bus';root.appendChild(b)}if(s.sectors.transport>50){const t=document.createElement('div');t.className='tram';root.appendChild(t)}}
}

function timeLabel(){const h=Math.floor(s.gameMinutes/60)%24,m=s.gameMinutes%60;return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`}
function dayPhase(){const h=Math.floor(s.gameMinutes/60)%24;if(h>=5&&h<8)return'dawn';if(h>=8&&h<18)return'day';if(h>=18&&h<21)return'dusk';return'night'}
function weatherLabel(){return({clear:'☀️ Klar',rain:'🌧️ Regen',snow:'❄️ Schnee',heat:'🔥 Hitze',cold:'🥶 Kälte',storm:'⛈️ Sturm',flood:'🌊 Hochwasser',wildfire:'🔥 Großbrand',quake:'🌍 Erdbeben'})[s.weather]||s.weather}
function rollWeather(){
 const month=Math.floor(((s.gameDay-1)%360)/30),winter=month<=1||month>=10,summer=month>=5&&month<=7,r=Math.random();
 let w='clear',temp=18;
 if(winter){if(r<.22){w='snow';temp=-3+Math.round(Math.random()*5)}else if(r<.36){w='cold';temp=-8+Math.round(Math.random()*6)}else if(r<.48){w='rain';temp=3+Math.round(Math.random()*5)}else{temp=4+Math.round(Math.random()*6)}}
 else if(summer){if(r<.18){w='heat';temp=32+Math.round(Math.random()*8)}else if(r<.32){w='storm';temp=25+Math.round(Math.random()*6)}else if(r<.48){w='rain';temp=18+Math.round(Math.random()*6)}else{temp=22+Math.round(Math.random()*7)}}
 else{if(r<.24){w='rain';temp=10+Math.round(Math.random()*8)}else if(r<.34){w='storm';temp=12+Math.round(Math.random()*7)}else{temp=13+Math.round(Math.random()*9)}}
 s.weather=w;s.temperature=temp;
 if(s.disasterCooldown>0)s.disasterCooldown--;else if(Math.random()<.04)triggerDisaster();
 applyWeatherEconomy()
}
function applyWeatherEconomy(){
 if(s.weather==='heat'){s.economy-=1;s.sectors.energy-=1}
 if(s.weather==='cold'){s.budget-=8;s.sectors.energy-=1}
 if(s.weather==='storm'){s.budget-=12;s.sectors.transport-=1}
 if(s.weather==='snow'){s.budget-=6;s.sectors.transport-=1}
 if(s.weather==='rain'&&s.sectors.environment<35)s.budget-=4;
 normalize()
}
function triggerDisaster(){
 const d=['flood','wildfire','quake'][Math.floor(Math.random()*3)];s.weather=d;s.disasterCooldown=10;
 if(d==='flood'){s.budget-=120;s.debt+=4;s.approval-=4;s.sectors.transport-=7;s.sectors.housing-=5;s.sectors.environment-=3;s.flags.rebuild='Hochwasser';s.rebuildType='Hochwasser';s.damage=65;s.rebuildStage=1}
 else if(d==='wildfire'){s.budget-=95;s.approval-=3;s.sectors.environment-=8;s.sectors.health-=3;s.flags.rebuild='Großbrand';s.rebuildType='Großbrand';s.damage=50;s.rebuildStage=1}
 else{s.budget-=160;s.debt+=6;s.approval-=5;s.sectors.housing-=7;s.sectors.transport-=8;s.sectors.health-=4;s.flags.rebuild='Erdbeben';s.rebuildType='Erdbeben';s.damage=80;s.rebuildStage=1}
 normalize()
}

function rebuildOptions(){
 if(!s.flags.rebuild)return[];
 return [
  ['Sofortiger Notkredit','+220 Mio. Budget, aber deutlich mehr Schulden',{budget:220,debt:12,approval:3,damage:-30,sectors:{housing:4,transport:4}}],
  ['Steuern vorübergehend erhöhen','Haushalt stabilisieren, aber Zustimmung sinkt',{budget:140,approval:-8,damage:-20,sectors:{commerce:-2}}],
  ['Hilfsfonds beantragen','Weniger Schulden, aber langsamer Wiederaufbau',{budget:100,approval:2,damage:-18,sectors:{social:2}}],
  ['Resilient neu aufbauen','Teuer, aber langfristig robuster',{budget:-120,debt:5,approval:6,damage:-40,sectors:{housing:5,transport:5,environment:7,energy:4}}]
 ];
}
function applyRebuildChoice(label,e){
 s.budget+=e.budget||0;s.debt+=e.debt||0;s.approval+=e.approval||0;s.damage=clamp(s.damage+(e.damage||0),0,100);
 if(e.sectors)for(const[k,v]of Object.entries(e.sectors))s.sectors[k]=clamp((s.sectors[k]||0)+v,0,100);
 if(s.damage<=15){
   s.flags.rebuild='';s.rebuildType='';s.rebuildStage=0;s.damage=0;s.approval+=4;
 }else s.rebuildStage++;
 normalize();renderRebuildPanel();renderCity('isoCity');update();save()
}
function renderRebuildPanel(){
 const panel=$('rebuildPanel');
 if(!s.flags.rebuild){panel.classList.add('hidden');return}
 panel.classList.remove('hidden');
 $('rebuildTitle').textContent=`${s.rebuildType}: Wiederaufbau Phase ${s.rebuildStage}`;
 $('rebuildText').textContent=`Schadensgrad: ${Math.round(s.damage)} %. Der Wiederaufbau belastet Haushalt und Wirtschaft. Je nach Strategie entstehen andere langfristige Folgen.`;
 $('rebuildChoices').innerHTML='';
 rebuildOptions().forEach(([label,text,e])=>{
   const b=document.createElement('button');b.className='rebuild-choice';
   b.innerHTML=`<strong>${label}</strong><small>${text}</small>`;
   b.addEventListener('click',()=>applyRebuildChoice(label,e));
   $('rebuildChoices').appendChild(b)
 })
}
function renderWeather(){
 $('clockV').textContent=timeLabel();$('dayV').textContent=`Tag ${s.gameDay}`;$('weatherV').textContent=weatherLabel();$('tempV').textContent=`${s.temperature} °C`;
 const vp=$('cityViewport');vp.classList.remove('dawn','day','dusk','night');vp.classList.add(dayPhase());
 const layer=$('weatherLayer');layer.className='weather-layer';
 const cls={rain:'rain',snow:'snow',heat:'heat',cold:'cold',storm:'storm',flood:'disaster rain',wildfire:'disaster heat',quake:'disaster'}[s.weather];
 if(cls)cls.split(' ').forEach(c=>layer.classList.add(c))
}
function tickClock(){
 if(!s.autoTime||s.timeSpeed===0)return;
 s.gameMinutes+=s.timeSpeed;
 if(s.gameMinutes>=1440){s.gameMinutes-=1440;s.gameDay++;rollWeather();save()}
 renderWeather()
}

function update(){
 $('levelV').textContent=`${s.level}/100`;$('budgetV').textContent=`${Math.round(s.budget)} Mio. €`;$('debtV').textContent=`${Math.round(s.debt)}%`;$('approvalV').textContent=`${Math.round(s.approval)}%`;$('economyV').textContent=Math.round(s.economy);$('timeDebtV').textContent=`${Math.round(s.timeDebt)}%`;
 $('debtLimitText').textContent=`${Math.round(s.debt)} / ${s.debtLimit}%`;$('debtBar').style.width=Math.min(100,s.debt/s.debtLimit*100)+'%';$('debtWarning').classList.toggle('hidden',s.debt<s.debtLimit);
 $('incomeV').textContent=Math.round(s.income)+' Mio.';$('mandatoryV').textContent=Math.round(s.mandatory)+' Mio.';$('investV').textContent=Math.max(0,Math.round(s.budget))+' Mio.';
 $('approvalText').textContent=Math.round(s.approval)+'%';$('approvalBar').style.width=s.approval+'%';$('electionText').textContent=s.approval>=60?'Wiederwahl derzeit wahrscheinlich.':s.approval>=42?'Wahl bleibt offen.':'⚠ Amtsverlust wahrscheinlich.';
 const f=forecastTD();$('forecastDebt').textContent=f+'%';$('forecastText').textContent=f<30?'Stabile Zeitlinie erwartet.':f<60?'Erhöhtes Risiko.':f<85?'Hohe Zeitkonflikt-Gefahr.':'Kollaps wahrscheinlich.';
 $('cityTitle').textContent=`Nova Stadt · ${dominantPath()}`;renderCity('isoCity');renderWeather();renderSectors();renderDistricts();miniCompare();updateAlert();renderRebuildPanel();save()
}
function renderSectors(){
 $('sectorBars').innerHTML=Object.entries(sectorMeta).map(([k,[n,ic]])=>`<div class="sector-row"><span>${ic} ${n}</span><div class="microbar"><i style="width:${s.sectors[k]}%"></i></div><b>${Math.round(s.sectors[k])}</b></div>`).join('')
}
function renderDistricts(){
 const top=Object.entries(s.sectors).sort((a,b)=>b[1]-a[1]).slice(0,6);$('districtStrip').innerHTML=top.map(([k,v])=>`<span>${sectorMeta[k][1]} ${sectorMeta[k][0]} ${Math.round(v)}</span>`).join('')
}
function updateAlert(){
 let t='';if(s.approval<35)t='⚠ PROTESTE VOR DEM RATHAUS';else if(s.debt>=s.debtLimit)t='🔒 SCHULDENGRENZE AKTIV';else if(s.timeDebt>=70)t='🌀 SCHWERE ZEITANOMALIEN';
 $('cityAlert').textContent=t;$('cityAlert').classList.toggle('hidden',!t)
}
function showInter(label,before){
 $('gameScreen').classList.add('hidden');$('intermission').classList.remove('hidden');$('interTitle').textContent=`Folgen von „${label}“`;renderCity('interIsoCity','normal');
 $('interApproval').textContent=Math.round(s.approval)+'%';$('interEconomy').textContent=Math.round(s.economy);$('interBudget').textContent=Math.round(s.budget)+' Mio.';$('interTimeDebt').textContent=Math.round(s.timeDebt)+'%';
 $('visualChange').textContent=sectorChanges(before);$('interForecast').textContent=`Wenn dein Kurs ähnlich bleibt, liegt die Zeitschuld bei Level 100 voraussichtlich bei rund ${forecastTD()} %. Stadtprofil: ${dominantPath()}.`
}
function next(){
 if(s.approval<25){finish('Vorzeitig abgesetzt','Deine politische Unterstützung ist kollabiert.');return}
 if(!election()){finish('Wahl verloren',`Du hast die Bürgermeisterwahl auf Level ${s.level} verloren.`);return}
 if(s.level>=100){finish('100 Level geschafft','Du hast eine vollständige politische Ära geprägt.');return}
 s.level++;s.year++;$('intermission').classList.add('hidden');$('gameScreen').classList.remove('hidden');update();renderEvent();if([10,25,50,75,90].includes(s.level))openCompare()
}
function totalScore(){return Math.round(s.score+cityDev()*9+s.approval*4+s.economy*5+s.social*4+(100-s.debt)*3+(100-s.timeDebt)*5+s.electionWins*150)}
function finish(title,text){
 $('gameScreen').classList.add('hidden');$('intermission').classList.add('hidden');$('compareScreen').classList.add('hidden');$('endScreen').classList.remove('hidden');$('endTitle').textContent=title;$('endText').textContent=text;
 const sc=totalScore(),profile=dominantPath();$('endScore').innerHTML=`<b>${profile}</b><br>Punkte: ${sc}<br>Zeitschuld: ${Math.round(s.timeDebt)}%<br>Schulden: ${Math.round(s.debt)}%<br>Zustimmung: ${Math.round(s.approval)}%<br>Level: ${s.level}`;
 let list=JSON.parse(localStorage.getItem(RANK)||'[]');list.push({score:sc,td:Math.round(s.timeDebt),level:s.level,profile});list.sort((a,b)=>b.score-a.score||a.td-b.td);list=list.slice(0,10);localStorage.setItem(RANK,JSON.stringify(list));localStorage.removeItem(SAVE);renderRank(list)
}
function renderRank(list=JSON.parse(localStorage.getItem(RANK)||'[]')){
 $('rankingBody').innerHTML=list.map((r,i)=>`<tr><td>${i+1}</td><td>${r.score}</td><td>${r.td}%</td><td>${r.level}</td><td>${r.profile}</td></tr>`).join('')||'<tr><td colspan="5">Noch keine Ergebnisse</td></tr>'
}
function openCompare(){
 $('gameScreen').classList.add('hidden');$('compareScreen').classList.remove('hidden');
 const me={name:'Deine Stadt',economy:s.economy,social:s.social,debt:s.debt,approval:s.approval,timeDebt:s.timeDebt,dev:cityDev(),me:true};
 const rows=[me,...rivals].sort((a,b)=>b.dev-a.dev);$('compareBody').innerHTML=rows.map((r,i)=>`<tr><td>${i+1}</td><td>${r.me?'<b>'+r.name+'</b>':r.name}</td><td>${Math.round(r.dev)}</td><td>${Math.round(r.economy)}</td><td>${Math.round(r.social)}</td><td>${Math.round(r.debt)}%</td><td>${Math.round(r.approval)}%</td><td>${Math.round(r.timeDebt)}%</td></tr>`).join('');
 const pos=rows.findIndex(r=>r.me)+1;$('compareVerdict').innerHTML=`<b>Gesamtrang ${pos} von ${rows.length}</b><br>${pos<=2?'Deine Stadt entwickelt sich überdurchschnittlich.':'Mehrere Rivalen liegen vor dir.'}<br>Prognose Zeitschuld Level 100: <b>${forecastTD()}%</b>.`
}
function miniCompare(){
 const all=[{name:'Du',dev:cityDev()},...rivals.map(r=>({name:r.name,dev:r.dev}))].sort((a,b)=>b.dev-a.dev);$('miniCompare').innerHTML=all.slice(0,3).map((r,i)=>`<p>${i+1}. <b>${r.name}</b> · ${Math.round(r.dev)}</p>`).join('')
}
function save(){localStorage.setItem(SAVE,JSON.stringify(s));$('continueBtn').classList.remove('hidden')}
function start(load=false){if(!load)s=fresh();$('startScreen').classList.add('hidden');$('endScreen').classList.add('hidden');$('gameScreen').classList.remove('hidden');update();renderEvent()}
$('newBtn').addEventListener('click',()=>start(false));$('continueBtn').addEventListener('click',()=>{try{s={...fresh(),...JSON.parse(localStorage.getItem(SAVE))};start(true)}catch{start(false)}});
$('nextBtn').addEventListener('click',next);$('compareBtn').addEventListener('click',openCompare);$('closeCompare').addEventListener('click',()=>{$('compareScreen').classList.add('hidden');$('gameScreen').classList.remove('hidden')});$('againBtn').addEventListener('click',()=>start(false));
document.querySelectorAll('.viewBtn').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.viewBtn').forEach(x=>x.classList.remove('active'));b.classList.add('active');s.view=b.dataset.view;renderCity('isoCity',s.view);save()}));
$('dayNightBtn').addEventListener('click',()=>{s.autoTime=!s.autoTime;$('dayNightBtn').textContent=s.autoTime?'🕒 Auto-Zeit':'⏸ Manuelle Zeit';save()});
$('timeSpeed').addEventListener('change',e=>{s.timeSpeed=Number(e.target.value);save()});
setInterval(tickClock,1000);
$('rankingBtn').addEventListener('click',()=>{renderRank();$('startScreen').classList.add('hidden');$('gameScreen').classList.add('hidden');$('endScreen').classList.remove('hidden');$('endTitle').textContent='Lokale Rangliste';$('endText').textContent='Sortiert nach Punkten, bei Gleichstand nach niedriger Zeitschuld.';$('endScore').innerHTML=''});
const gd=$('guideDialog');$('guideBtn').addEventListener('click',()=>gd.showModal());$('guideClose').addEventListener('click',()=>gd.close());$('deTab').addEventListener('click',()=>{$('guideDE').classList.remove('hidden');$('guideEN').classList.add('hidden')});$('enTab').addEventListener('click',()=>{$('guideDE').classList.add('hidden');$('guideEN').classList.remove('hidden')});
if(localStorage.getItem(SAVE))$('continueBtn').classList.remove('hidden');renderRank();setTimeout(()=>{if($('timeSpeed'))$('timeSpeed').value=String(s.timeSpeed||3);renderWeather()},0);if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));