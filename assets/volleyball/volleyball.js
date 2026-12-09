// Volleyball-Taktiktafel und Quiz. Wird nur vom Beitrag geladen, der sie in extra_js nennt.
(function () {
const $ = id => document.getElementById(id);
if (!$('vb-tafel')) return;

// Farben passend zu den Tokens in styles.css
const COL = {court: '#3d2566', front: '#ff746d', back: '#9a8ff0', setter: '#ffcf87', atk: '#f8443b', ink: '#120a24', line: '#fdf9f0'};

// Positionen in Metern: [x von links, y vom Netz]
const B = {
grund:{vor:{4:[1.5,1],3:[4.5,1],2:[7.5,1],5:[1.5,7],6:[4.5,3.5],1:[7.5,7]},hinten:{4:[1.5,1],3:[4.5,1],2:[7.5,1],5:[1,6],6:[4.5,8.3],1:[8,6]}},
links:{vor:{4:[1.3,0.5],3:[2.6,0.5],2:[7,3.5],6:[3.4,3.4],5:[1,7.5],1:[7.5,7.5]},hinten:{4:[1.3,0.5],3:[2.6,0.5],2:[7,3.5],5:[0.8,6],6:[4.8,8.3],1:[8.2,6]}},
mitte:{vor:{3:[4.5,0.5],4:[1.5,3.5],2:[7.5,3.5],6:[4.5,3.4],5:[1.5,7.5],1:[7.5,7.5]},hinten:{3:[4.5,0.5],4:[1,3],2:[8,3],5:[1,6.5],6:[4.5,8.3],1:[8,6.5]}},
rechts:{vor:{2:[7.7,0.5],3:[6.4,0.5],4:[2,3.5],6:[5.6,3.4],1:[8,7.5],5:[1.5,7.5]},hinten:{2:[7.7,0.5],3:[6.4,0.5],4:[2,3.5],1:[8.2,6],6:[4.2,8.3],5:[0.8,6]}}
};
const AN = {3:{4:[1.5,4],3:[5.5,0.8],2:[7.5,4],5:[2.5,7.5],6:[4.5,5.2],1:[6.5,7.5]},2:{4:[1.2,4],3:[4.5,3.2],2:[7,0.8],5:[2.5,7.2],6:[6,7.2],1:[7.8,4]}};
const O2 = {links:{2:[6.8,1.6]},mitte:{2:[7.2,1.4]}};
const O2H = {links:{2:[6.6,2.5]},mitte:{2:[7,2.4]}};
const A = {links:1.5,mitte:4.5,rechts:7.5};
// Texte je Sprache
const T = {
de:{
C:{
grund:{vor:"Nach eigenem Aufschlag: vorne drei blockbereit am Netz, die 6 auf etwa 3,5 m für kurze Bälle, 5 und 1 tief in den Ecken.",hinten:"Nach eigenem Aufschlag: vorne drei blockbereit am Netz, die 6 tief an der Grundlinie, 5 und 1 etwas weiter vorne an den Seitenlinien."},
links:{vor:"4 und 3 blocken. Die 6 steht direkt hinter dem Block für Lupfer, 2 löst sich vom Netz für kurze Diagonalbälle, 5 und 1 decken tief.",hinten:"4 und 3 blocken. 5 deckt die Linie, 1 die Diagonale, die 6 nimmt die langen Bälle. 2 löst sich vom Netz für kurze Bälle."},
mitte:{vor:"3 blockt allein. 4 und 2 gehen vom Netz weg, die 6 sichert direkt hinter dem Block, 5 und 1 decken tief.",hinten:"3 blockt allein. 4 und 2 nehmen die kurzen Bälle links und rechts, 5 und 1 die Seiten, die 6 hinten tief."},
rechts:{vor:"2 und 3 blocken. Die 6 steht hinter dem Block für Lupfer, 4 löst sich vom Netz, 1 und 5 decken tief.",hinten:"2 und 3 blocken. 1 deckt die Linie, 5 die Diagonale, die 6 nimmt die langen Bälle. 4 löst sich vom Netz für kurze Bälle."}},
C2:{
links:{vor:"4 und 3 blocken. Die 6 steht hinter dem Block für Lupfer, 5 und 1 decken tief. Die 2 stellt und bleibt deshalb nah am Netz, statt tief abzuwehren.",hinten:"4 und 3 blocken. 5 deckt die Linie, 1 die Diagonale, die 6 die langen Bälle. Weil vorne sonst niemand frei ist, löst sich die 2 etwas vom Netz und nimmt kurze Bälle rechts. Spielt sie den ersten Ball, stellt die 3."},
mitte:{vor:"3 blockt allein. 4 löst sich vom Netz, die 6 sichert hinter dem Block, 5 und 1 decken tief. Die 2 stellt und bleibt nah am Netz.",hinten:"3 blockt allein. 4 nimmt kurze Bälle links, die 2 löst sich etwas vom Netz und nimmt kurze Bälle rechts. 5 und 1 decken die Seiten, die 6 steht hinten tief. Spielt die 2 den ersten Ball, stellt die 3."}},
AC:{3:"Annahme in W-Form, gleich für beide Systeme. Die 3 stellt und steht schon am Netz, die anderen fünf nehmen an.",2:"Annahme in W-Form, gleich für beide Systeme. Die 2 stellt und wartet rechts am Netz, die anderen fünf nehmen an. Die Reihenfolge links-rechts und vorne-hinten bleibt eingehalten."},
SN:z=>" Der Zuspieler ("+z+") blockt mit und steht danach direkt am Netz zum Stellen.",
NB:{links4:["Die 4 blockt nicht, deshalb blockt die 3 allein außen an der Linie."," Die 4 löst sich vom Netz und nimmt kurze Bälle links."],
links3:["Die 3 blockt nicht, deshalb blockt die 4 allein."," Die 3 löst sich vom Netz und nimmt kurze Bälle in der Mitte und auf der Diagonalen."],
mitte3:["Die 3 blockt nicht, deshalb rückt die 2 zum Block in die Mitte."," Die 3 löst sich vom Netz und nimmt kurze Bälle rechts."],
rechts2:["Die 2 blockt nicht, deshalb blockt die 3 allein außen."," Die 2 löst sich vom Netz und nimmt kurze Bälle rechts."],
rechts3:["Die 3 blockt nicht, deshalb blockt die 2 allein."," Die 3 löst sich vom Netz und nimmt kurze Bälle in der Mitte und auf der Diagonalen."]},
SUF:{vor:" Die 6 sichert hinter dem Block, 5 und 1 decken tief.",hinten:" 5 und 1 decken die Seiten, die 6 steht hinten tief."},
setterStays:nb=>" Die "+nb+" bleibt als Zuspieler knapp hinter dem Netz und nimmt nur Bälle direkt am Netz, damit sie danach stellen kann.",
dig:" Die 2 löst sich etwas vom Netz und nimmt kurze Bälle rechts. Spielt sie den ersten Ball, stellt die 3.",
grundRep:['vorne drei blockbereit','vorne die Blocker blockbereit'],
grundSetter:nb=>" Die "+nb+" kann nicht blocken, bleibt als Zuspieler aber knapp hinter dem Netz.",
grundOther:nb=>" Die "+nb+" kann nicht blocken und steht deshalb schon etwas weiter vom Netz weg.",
noNeed:nb=>" Die "+nb+" müsste hier ohnehin nicht blocken.",
chipNb:nb=>'die '+nb+' blockt nicht',
UI:{vor:'Mitte vor',hinten:'Mitte hinten',3:'stellt von 3',2:'stellt von 2',annahme:'Annahme',grund:'Grundstellung',links:'Angriff links',mitte:'Angriff Mitte',rechts:'Angriff rechts',
gSys:'Abwehrsystem',gSet:'Zuspieler',gNob:'Wer vorne kann nicht blocken?',gZon:'Zuständigkeitsbereiche',gSit:'Situation',
nob0:'alle können',nob4:'die 4',nob3:'die 3',nob2:'die 2',show:'anzeigen',hide:'ausblenden',
lgFront:'vorne (4, 3, 2)',lgBack:'hinten (5, 6, 1)',lgSetter:'Zuspieler',lgAtk:'gegnerischer Angriff',lgBlock:'blockt gerade',lgNob:'kann nicht blocken',
net:'Netz',base:'Grundlinie',left:'links',right:'rechts',courtAria:'Eigene Feldhälfte von oben, Netz oben',nowAria:'Aktive Auswahl',
qStart:'Quiz starten',qNext:'Nächste Frage',qAria:'Quiz-Spielfeld'},
posQ:(k,setter,nob)=>{let r=setter?' (Zuspieler)':'';if(nob)r+=r?', kann nicht blocken':' (kann nicht blocken)';return 'Tippe ins Feld: Wo steht die '+k+r+'?';},
ballQ:'Wer nimmt diesen Ball?',ok:'Richtig. ',no:'Nicht ganz. ',
ballMsg:o=>'Den Ball nimmt die '+o+'.',blockMsg:k=>' Die '+k+' blockt gerade und hat keinen eigenen Bereich.',
score:(r,n)=>r+' von '+n+' richtig',
missMsg:(d,k)=>'Du lagst etwa '+d.toFixed(1).replace('.',',')+' m daneben. Das Kreuz ist dein Tipp, die '+k+' zeigt die richtige Stelle.'
},
en:{
C:{
grund:{vor:"After your own serve: the three front players are ready to block at the net, 6 at about 3.5 m for short balls, 5 and 1 deep in the corners.",hinten:"After your own serve: the three front players are ready to block at the net, 6 deep at the baseline, 5 and 1 a little further forward along the sidelines."},
links:{vor:"4 and 3 block. 6 stands right behind the block for tips, 2 comes off the net for short cross-court balls, 5 and 1 cover deep.",hinten:"4 and 3 block. 5 covers the line, 1 the diagonal, 6 takes the long balls. 2 comes off the net for short balls."},
mitte:{vor:"3 blocks alone. 4 and 2 move off the net, 6 backs up directly behind the block, 5 and 1 cover deep.",hinten:"3 blocks alone. 4 and 2 take the short balls left and right, 5 and 1 the sides, 6 deep at the back."},
rechts:{vor:"2 and 3 block. 6 stands behind the block for tips, 4 comes off the net, 1 and 5 cover deep.",hinten:"2 and 3 block. 1 covers the line, 5 the diagonal, 6 takes the long balls. 4 comes off the net for short balls."}},
C2:{
links:{vor:"4 and 3 block. 6 stands behind the block for tips, 5 and 1 cover deep. 2 is the setter and therefore stays close to the net instead of digging deep.",hinten:"4 and 3 block. 5 covers the line, 1 the diagonal, 6 the long balls. Since nobody else is free at the front, 2 comes slightly off the net and takes short balls on the right. If 2 plays the first ball, 3 sets."},
mitte:{vor:"3 blocks alone. 4 comes off the net, 6 backs up behind the block, 5 and 1 cover deep. 2 is the setter and stays close to the net.",hinten:"3 blocks alone. 4 takes short balls on the left, 2 comes slightly off the net and takes short balls on the right. 5 and 1 cover the sides, 6 stays deep. If 2 plays the first ball, 3 sets."}},
AC:{3:"Serve receive in a W formation, the same for both systems. 3 is the setter and is already at the net, the other five receive.",2:"Serve receive in a W formation, the same for both systems. 2 is the setter and waits on the right at the net, the other five receive. The left-right and front-back order is kept."},
SN:z=>" The setter ("+z+") blocks too and is then right at the net to set.",
NB:{links4:["4 doesn't block, so 3 blocks alone on the outside at the line."," 4 comes off the net and takes short balls on the left."],
links3:["3 doesn't block, so 4 blocks alone."," 3 comes off the net and takes short balls in the middle and on the diagonal."],
mitte3:["3 doesn't block, so 2 moves to the middle to block."," 3 comes off the net and takes short balls on the right."],
rechts2:["2 doesn't block, so 3 blocks alone on the outside."," 2 comes off the net and takes short balls on the right."],
rechts3:["3 doesn't block, so 2 blocks alone."," 3 comes off the net and takes short balls in the middle and on the diagonal."]},
SUF:{vor:" 6 backs up behind the block, 5 and 1 cover deep.",hinten:" 5 and 1 cover the sides, 6 stays deep."},
setterStays:nb=>" As the setter, "+nb+" stays just behind the net and only takes balls right at the net, so they can set afterwards.",
dig:" 2 comes slightly off the net and takes short balls on the right. If 2 plays the first ball, 3 sets.",
grundRep:['the three front players are ready to block','the blockers are ready to block'],
grundSetter:nb=>" "+nb+" can't block, but as the setter stays just behind the net.",
grundOther:nb=>" "+nb+" can't block and therefore stands a bit further off the net.",
noNeed:nb=>" "+nb+" wouldn't have to block here anyway.",
chipNb:nb=>nb+" doesn't block",
UI:{vor:'Middle up',hinten:'Middle back',3:'sets from 3',2:'sets from 2',annahme:'Serve receive',grund:'Base position',links:'Attack left',mitte:'Attack middle',rechts:'Attack right',
gSys:'Defense system',gSet:'Setter',gNob:"Who at the front can't block?",gZon:'Zones of responsibility',gSit:'Situation',
nob0:'everyone can',nob4:'4',nob3:'3',nob2:'2',show:'show',hide:'hide',
lgFront:'front (4, 3, 2)',lgBack:'back (5, 6, 1)',lgSetter:'setter',lgAtk:'opposing attack',lgBlock:'blocking',lgNob:"can't block",
net:'Net',base:'Baseline',left:'left',right:'right',courtAria:'Own half of the court from above, net at the top',nowAria:'Current selection',
qStart:'Start quiz',qNext:'Next question',qAria:'Quiz court'},
posQ:(k,setter,nob)=>{let r=setter?' (setter)':'';if(nob)r+=r?", can't block":" (can't block)";return 'Tap the court: where does player '+k+r+' stand?';},
ballQ:'Who takes this ball?',ok:'Correct. ',no:'Not quite. ',
ballMsg:o=>'Player '+o+' takes this ball.',blockMsg:k=>' Player '+k+' is blocking and has no zone of their own.',
score:(r,n)=>r+' of '+n+' correct',
missMsg:(d,k)=>'You were about '+d.toFixed(1)+' m off. The cross is your guess, player '+k+' shows the right spot.'
}};
let lang='de';try{if(localStorage.getItem('vb-lang')==='en')lang='en';}catch(e){}
const L=()=>T[lang];
const NS = "http://www.w3.org/2000/svg";
const X = v => 50+v*33.33, Y = v => 40+v*33.33;
const isFront = k => k==4||k==3||k==2;
const fillFor = (k,z) => String(k)===z ? COL.setter : isFront(k) ? COL.front : COL.back;

const g = $('vb-players'); const els = {};
[4,3,2,5,6,1].forEach(k => {
  const e = document.createElementNS(NS,'g'); e.setAttribute('class','vb-pl');
  e.innerHTML = '<circle class="hl" r="23" fill="none" stroke-width="3.5"/><circle class="bd" r="17" stroke="'+COL.line+'" stroke-width="2.5"/><text text-anchor="middle" dominant-baseline="central" font-family="Sora,Arial,sans-serif" font-weight="600" font-size="17" fill="'+COL.ink+'">'+k+'</text>';
  g.appendChild(e); els[k] = e;
});

const BL = {links:['4','3'],mitte:['3'],rechts:['2','3']};
const NB = {
links:{4:{p:{3:[1.6,0.5],4:[1.5,3]},b:['3']},
3:{p:{4:[1.4,0.5],3:[5,2.5]},ps:[3.5,1.6],b:['4']}},
mitte:{3:{p:{2:[4.5,0.5],3:[6.8,2.6]},ps:[6.6,1.6],b:['2']}},
rechts:{2:{p:{3:[7.4,0.5],2:[7.5,3]},ps:[6.2,1.8],b:['3']},
3:{p:{2:[7.6,0.5],3:[4,2.5]},ps:[5.5,1.6],b:['2']}}
};

// Wer ist für Punkt (cx, cy) zuständig: nächster Nicht-Blocker, der Zuspieler nur direkt bei sich
function ownerAt(d,ex,dig,zz,cx,cy){
  let best=null,bd=1e9;const ids=Object.keys(d).filter(k=>!ex.includes(k));
  for(const k of ids){const dx=d[k][0]-cx,dy=d[k][1]-cy,r=dx*dx+dy*dy;if(k===zz&&!dig&&r>2.25&&ids.length>1)continue;const q=r*(k===zz&&!dig?6:1);if(q<bd){bd=q;best=k;}}
  return best;}

function zoneHTML(d,ex,dig,zz){
  const N=72,st=9/N,own=[];
  for(let j=0;j<N;j++){own[j]=[];for(let i=0;i<N;i++)own[j][i]=ownerAt(d,ex,dig,zz,(i+.5)*st,(j+.5)*st);}
  const u=33.33*st;let p='';const sp={};
  for(let j=0;j<N;j++){let i=0;while(i<N){let e=i;while(e+1<N&&own[j][e+1]===own[j][i])e++;
    const k=own[j][i];sp[k]=(sp[k]||'')+'M'+(50+i*u).toFixed(2)+' '+(40+j*u).toFixed(2)+'h'+((e-i+1)*u).toFixed(2)+'v'+u.toFixed(2)+'h-'+((e-i+1)*u).toFixed(2)+'z';i=e+1;}}
  let h='';for(const k in sp)h+='<path d="'+sp[k]+'" fill="'+fillFor(k,zz)+'" shape-rendering="crispEdges"/>';
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){
    if(i+1<N&&own[j][i]!==own[j][i+1])p+='M'+(50+(i+1)*u).toFixed(1)+' '+(40+j*u).toFixed(1)+'v'+u.toFixed(2);
    if(j+1<N&&own[j][i]!==own[j+1][i])p+='M'+(50+i*u).toFixed(1)+' '+(40+(j+1)*u).toFixed(1)+'h'+u.toFixed(2);}
  return '<g opacity="0.42">'+h+'</g><path d="'+p+'" fill="none" stroke="'+COL.line+'" stroke-opacity="0.8" stroke-width="2" stroke-linecap="square"/>';}

function calc(s,z,t,nb){
  const dig=s==='hinten'&&z==='2'&&(t==='links'||t==='mitte')&&nb!=='3';
  let d=t==='annahme'?AN[z]:Object.assign({},B[t][s],z==='2'&&O2[t]?(dig?O2H[t]:O2[t]):{});
  let bl=BL[t]?BL[t].filter(k=>!(z==='2'&&k==='2'&&t!=='rechts')):[];
  const fix=nb!=='0'&&NB[t]&&NB[t][nb];
  if(fix){d=Object.assign({},d,fix.p);bl=fix.b.slice();if(nb===z&&fix.ps)d[nb]=fix.ps;}
  else if(t==='grund'&&nb!=='0'){d=Object.assign({},d);d[nb]=[d[nb][0],nb===z?1.6:2.2];}
  return {d,bl,dig,zd:dig&&!bl.includes('2'),fix};}

function capFor(s,z,t,nb){
  const {bl,dig,fix}=calc(s,z,t,nb),l=L();let c;
  if(t==='annahme')c=l.AC[z];
  else if(fix){const f=l.NB[t+nb];c=f[0]+(nb===z?l.setterStays(nb):f[1])+l.SUF[s];if(nb!==z&&bl.includes(z))c+=l.SN(z);if(dig)c+=l.dig;}
  else if(z==='2'&&l.C2[t])c=l.C2[t][s];
  else{c=l.C[t][s];if(t==='rechts'||(z==='3'&&(t==='links'||t==='mitte')))c+=l.SN(z);}
  if(t==='grund'&&nb!=='0'){c=c.replace(l.grundRep[0],l.grundRep[1]);c+=nb===z?l.grundSetter(nb):l.grundOther(nb);}
  if(!fix&&nb!=='0'&&BL[t])c+=l.noNeed(nb);
  return c;}

function chips(s,z,t,nb){const u=L().UI,n=[u[s],u[z],u[t]];if(nb!=='0'&&t!=='annahme')n.push(L().chipNb(nb));return n.map(x=>'<span>'+x+'</span>').join('');}

// Taktiktafel
let s='vor',z='3',t='grund',nb='0',zn='1';
function draw(){
  const {d,bl,zd}=calc(s,z,t,nb);
  for(const k in d){
    const e=els[k];e.style.transform='translate('+X(d[k][0])+'px,'+Y(d[k][1])+'px)';
    e.querySelector('.bd').setAttribute('fill',fillFor(k,z));
    const hl=e.querySelector('.hl');
    if(bl.includes(String(k))){hl.setAttribute('stroke',COL.line);hl.removeAttribute('stroke-dasharray');hl.style.opacity=1;}
    else if(String(k)===nb&&t!=='annahme'){hl.setAttribute('stroke',COL.line);hl.setAttribute('stroke-dasharray','5 4');hl.style.opacity=.8;}
    else hl.style.opacity=0;
  }
  const a=$('vb-atk');
  if(A[t]!==undefined){a.style.opacity=1;a.style.transform='translate('+X(A[t])+'px,18px)';}else a.style.opacity=0;
  const zg=$('vb-zones');
  if(zn==='0')zg.style.opacity=0;else{zg.innerHTML=zoneHTML(d,bl,zd,z);zg.style.opacity=1;}
  $('vb-cap').textContent=capFor(s,z,t,nb);
  $('vb-now').innerHTML=chips(s,z,t,nb);
}
function wire(id,f){
  const bs=document.querySelectorAll('#'+id+' button');
  bs.forEach(b=>{b.setAttribute('aria-pressed',b.classList.contains('on'));b.addEventListener('click',()=>{f(b.dataset.v);bs.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b);});draw();});});}
wire('vb-sys',v=>s=v);wire('vb-set',v=>z=v);wire('vb-sit',v=>t=v);wire('vb-nob',v=>nb=v);wire('vb-zon',v=>zn=v);

// Sprachumschalter: setzt alle festen Beschriftungen und zeichnet Tafel und Quiz neu
let relang=()=>{};
function setLang(v){
  lang=v;try{localStorage.setItem('vb-lang',v);}catch(e){}
  const u=L().UI;
  document.querySelectorAll('.vb[lang]').forEach(e=>e.setAttribute('lang',v));
  document.querySelectorAll('.vb [data-t]').forEach(e=>{if(u[e.dataset.t]!==undefined)e.textContent=u[e.dataset.t];});
  document.querySelectorAll('.vb [data-ta]').forEach(e=>e.setAttribute('aria-label',u[e.dataset.ta]));
  document.querySelectorAll('.vb-lang button').forEach(b=>{const on=b.dataset.lang===v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
  draw();relang();}
document.querySelectorAll('.vb-lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
setLang(lang);

// Quiz
const qsvg=$('vb-qsvg');
if(!qsvg)return;
const TXT=(x,y,a,s)=>'<text x="'+x+'" y="'+y+'" fill="'+COL.line+'" font-size="13" font-family="Arial,sans-serif"'+(a?' text-anchor="'+a+'"':'')+'>'+s+'</text>';
const COURT=()=>'<rect x="50" y="40" width="300" height="300" fill="'+COL.court+'"/><g data-q="z"></g><rect x="50" y="40" width="300" height="300" fill="none" stroke="'+COL.line+'" stroke-width="2.5"/><line x1="50" y1="140" x2="350" y2="140" stroke="'+COL.line+'" stroke-width="2.5"/><line x1="30" y1="40" x2="370" y2="40" stroke="'+COL.line+'" stroke-width="5"/>'+TXT(372,28,'end',L().UI.net)+TXT(356,136,'','3 m')+TXT(50,362,'',L().UI.left)+TXT(350,362,'end',L().UI.right)+'<g data-q="p"></g><g data-q="m"></g>';
const part=n=>qsvg.querySelector('[data-q="'+n+'"]');
const pick=a=>a[Math.floor(Math.random()*a.length)];
let Q=null,right=0,total=0,raf=0;

function pl(k,p,q){
  let r='';
  if(q.bl.includes(k))r='<circle r="23" fill="none" stroke="'+COL.line+'" stroke-width="3.5"/>';
  else if(k===q.nb&&q.t!=='annahme')r='<circle r="23" fill="none" stroke="'+COL.line+'" stroke-opacity="0.8" stroke-width="3" stroke-dasharray="5 4"/>';
  return '<g transform="translate('+X(p[0])+','+Y(p[1])+')">'+r+'<circle r="17" fill="'+fillFor(k,q.z)+'" stroke="'+COL.line+'" stroke-width="2.5"/><text text-anchor="middle" dominant-baseline="central" font-family="Sora,Arial,sans-serif" font-weight="600" font-size="17" fill="'+COL.ink+'">'+k+'</text></g>';}

const BALL='<circle r="11" fill="#fff" stroke="'+COL.ink+'" stroke-width="2"/><path d="M-11 0q11-7 22 0M0-11q-6 11 0 22" fill="none" stroke="'+COL.ink+'" stroke-width="1.5"/>';

function flight(x,y,q){
  const sx=A[q.t]!==undefined?X(A[q.t]):60+Math.random()*280,sy=A[q.t]!==undefined?18:0,ex=X(x),ey=Y(y);
  const qm=part('m');
  qm.innerHTML='<line x1="'+sx+'" y1="'+sy+'" x2="'+ex+'" y2="'+ey+'" stroke="'+COL.line+'" stroke-width="2" stroke-dasharray="3 6" opacity="0.8"/><ellipse data-q="sh" rx="9" ry="4" fill="#000" opacity="0.35" cx="'+ex+'" cy="'+(ey+9)+'"/><g data-q="ball">'+BALL+'</g>';
  const b=part('ball'),sh=part('sh');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){b.setAttribute('transform','translate('+ex+','+ey+')');return;}
  const D=1100,P=900,arc=q.t==='annahme'?70:35;let t0=null;
  const step=ts=>{if(t0===null)t0=ts;const e=(ts-t0)%(D+P),u=Math.min(e/D,1),k=u<1?u*(2-u)*.35+u*.65:1;
    const px=sx+(ex-sx)*k,py=sy+(ey-sy)*k,hgt=Math.sin(Math.PI*k)*arc,sc=1+Math.sin(Math.PI*k)*.35;
    b.setAttribute('transform','translate('+px.toFixed(1)+','+(py-hgt).toFixed(1)+') scale('+sc.toFixed(2)+')');
    sh.setAttribute('cx',px.toFixed(1));sh.setAttribute('cy',(py+9).toFixed(1));sh.setAttribute('opacity',(0.15+0.2*k).toFixed(2));
    raf=requestAnimationFrame(step);};
  raf=requestAnimationFrame(step);}

function newQ(){
  cancelAnimationFrame(raf);const type=Math.random()<.5?'pos':'ball';
  const q={s:pick(['vor','hinten']),z:pick(['3','2']),t:pick(['annahme','links','mitte','rechts','links','mitte','rechts']),nb:pick(['0','0','0','4','3','2'])};
  if(q.t==='annahme')q.nb='0';
  Object.assign(q,calc(q.s,q.z,q.t,q.nb));q.type=type;q.done=false;
  qsvg.innerHTML=COURT();
  if(A[q.t]!==undefined)qsvg.insertAdjacentHTML('beforeend','<circle cx="'+X(A[q.t])+'" cy="18" r="9" fill="'+COL.atk+'" stroke="'+COL.line+'" stroke-width="2"/>');
  const qp=part('p');
  if(q.type==='pos'){
    q.k=pick(Object.keys(q.d));
    qp.innerHTML=Object.keys(q.d).filter(k=>k!==q.k).map(k=>pl(k,q.d[k],q)).join('');
    $('vb-qa').innerHTML='';
  }else{
    let x,y,o;for(let n=0;n<200;n++){x=.4+Math.random()*8.2;y=.6+Math.random()*8;o=ownerAt(q.d,q.bl,q.zd,q.z,x,y);
      if([[.7,0],[-.7,0],[0,.7],[0,-.7]].every(([a,b])=>ownerAt(q.d,q.bl,q.zd,q.z,x+a,y+b)===o))break;}
    q.x=x;q.y=y;q.o=o;
    qp.innerHTML=Object.keys(q.d).map(k=>pl(k,q.d[k],q)).join('');
    flight(x,y,q);
    $('vb-qa').innerHTML=['4','3','2','5','6','1'].map(k=>'<button type="button" data-k="'+k+'">'+k+'</button>').join('');
    document.querySelectorAll('#vb-qa button').forEach(b=>b.addEventListener('click',()=>answerBall(b.dataset.k)));
  }
  const f=$('vb-qf');f.hidden=true;f.className='vb-fb';
  $('vb-qnext').hidden=true;
  Q=q;qText();}

// Fragetext, Auswahl-Chips und Rückmeldung in der aktuellen Sprache
function qText(){
  const q=Q,l=L();if(!q)return;
  $('vb-qq').textContent=q.type==='pos'?l.posQ(q.k,q.k===q.z,q.k===q.nb&&q.t!=='annahme'):l.ballQ;
  $('vb-qsc').innerHTML=chips(q.s,q.z,q.t,q.nb);
  if(q.done){const f=$('vb-qf');f.innerHTML='';const b=document.createElement('b');b.textContent=q.ok?l.ok:l.no;const m=q.msg(l);f.append(b,document.createTextNode((m?m+' ':'')+capFor(q.s,q.z,q.t,q.nb)));}
  if(total)$('vb-qs').textContent=l.score(right,total);}

function reveal(ok,msg){
  const q=Q;q.done=true;total++;if(ok)right++;
  part('z').innerHTML=zoneHTML(q.d,q.bl,q.zd,q.z);
  const f=$('vb-qf');f.hidden=false;f.className='vb-fb '+(ok?'ok':'no');
  q.ok=ok;q.msg=msg;qText();
  $('vb-qnext').hidden=false;}

function answerBall(k){
  if(!Q||Q.done)return;const q=Q;const ok=k===q.o;
  document.querySelectorAll('#vb-qa button').forEach(b=>{if(b.dataset.k===q.o)b.classList.add('ok');else if(b.dataset.k===k)b.classList.add('no');});
  reveal(ok,l=>ok?'':l.ballMsg(q.o)+(q.bl.includes(k)?l.blockMsg(k):''));}

qsvg.addEventListener('click',e=>{
  if(!Q||Q.done||Q.type!=='pos')return;
  const pt=qsvg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const m=pt.matrixTransform(qsvg.getScreenCTM().inverse());
  const mx=(m.x-50)/33.33,my=(m.y-40)/33.33,c=Q.d[Q.k],dist=Math.hypot(mx-c[0],my-c[1]);
  const ok=dist<=1.5;
  part('m').innerHTML='<g transform="translate('+m.x+','+m.y+')" stroke="'+COL.line+'" stroke-width="4" stroke-linecap="round"><path d="M-9-9L9 9M9-9L-9 9"/></g>';
  part('p').insertAdjacentHTML('beforeend',pl(Q.k,c,Q));
  const k=Q.k;reveal(ok,l=>ok?'':l.missMsg(dist,k));});

$('vb-qstart').addEventListener('click',()=>{$('vb-qbox').hidden=false;$('vb-qstart').hidden=true;newQ();});
$('vb-qnext').addEventListener('click',newQ);
// Bei Sprachwechsel: Feldbeschriftung im Quiz tauschen, Texte neu setzen
relang=()=>{const u=L().UI,tx=qsvg.querySelectorAll(':scope > text');if(tx.length===4){tx[0].textContent=u.net;tx[2].textContent=u.left;tx[3].textContent=u.right;}qText();};
})();
