const $=s=>document.querySelector(s), stage=$('#stage'),dev=$('#dev'),scr=$('#scr'),pop=$('#pop'),home=$('#home'),app=$('#app'),shots=$('#shots'),ov=$('.ov'),grip=$('#grip'),story=$('#story');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).concat(h.length>7?parseInt(h.slice(7),16)/255:1);
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return `rgba(${[0,1,2].map(i=>Math.round(lerp(a[i],b[i],t)))},${lerp(a[3],b[3],t).toFixed(3)})`};

/* ---- parts: each is one element with a phone position and a web position ---- */
const parts=[]; // {el,win:[from,to],fade:[from,to],A,B}
function add(name,html,cls='',win=[0,.85],fade){const el=document.createElement('div');el.className=cls;el.innerHTML=html;el.dataset.n=name;pop.append(el);const o={name,el,win,fade:fade||win};parts.push(o);return o}
const TOTE='<svg viewBox="0 0 388 481" class="ic"><path fill="none" stroke="currentColor" stroke-width="14.8" d="M83.5 226a110.5 218.5 0 0 1 221 0M112.5 226a81.5 190 0 0 1 163 0"/><path fill="currentColor" d="M0 212H388V405a76 76 0 0 1-76 76H76a76 76 0 0 1-76-76Z"/><circle cx="194" cy="346.5" r="56.5" fill="#FF5A4E"/></svg>';
const Pp='M0 100a100 100 0 1 1 60 91.65V269H0Zm60 0a40 40 0 1 0 80 0a40 40 0 1 0-80 0Z',Uu='M0 3H60V108a32 32 0 0 0 64 0V3H184V108a92 92 0 0 1-184 0Z';
const WORD=`<svg viewBox="0 0 984 269" class="ic"><g fill="#2340E8" fill-rule="evenodd"><path d="${Pp}"/><circle cx="300" cy="100" r="100" fill="#FF5A4E"/><path d="${Pp}" transform="translate(400)"/><path d="${Uu}" transform="translate(600)"/><path d="${Pp}" transform="translate(784)"/></g></svg>`;

add('list','','',[.06,.52]);                       // white sheet behind the orders
add('top','','',[.06,.52]);             // cobalt top -> white sales card
add('mark',`<div style="width:100%;height:100%;border-radius:50%;background:#1F6F5C;color:#fff;display:grid;place-items:center;font-weight:700;font-size:1.7em">M</div>`,'g',[.06,.52]);
add('shop','Mitti Studio','nl',[.06,.52]);
add('dom','Live · mitti-studio.mypopup.shop','nl',[.06,.52]);
add('i1',IC['external-link'],'',[.06,.52]);
add('i2',IC['share-2'],'',[.06,.52]);
add('sl','Today’s sales','nl',[.06,.52]);
add('amt','₹8,450.00','nl num',[.06,.52]);
add('cnt','<b>11 orders</b> · ↗ 6.2% vs ₹7,960.00 yesterday','nl num',[.06,.52]);
add('spark','<svg viewBox="0 0 96 36" preserveAspectRatio="none" class="ic"><path d="M2 27 17 21 32 15 48 25 63 9 78 14 94 3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>','',[.06,.52]);
add('v1','<div class="tile"><h4>Visits (30d)</h4><strong class="num">1,842</strong><em>↗ 12.0%</em></div>','g',[.06,.52]);
add('v2','<div class="tile"><h4>Avg order</h4><strong class="num">₹792.00</strong><em>↗ 8.0%</em></div>','g',[.06,.52]);
add('alert','<div class="row" style="height:100%"><div class="f"><h3>4 orders need packing</h3><p>Oldest is 18 min waiting</p></div><div class="pill"><b>Pack now</b></div></div>','g',[.06,.52]);
add('oh','<div class="row"><div class="f"><h3 style="font-size:1.7em">Needs your action</h3></div><b style="font-size:1.4em;color:var(--cobalt)">View all</b></div>','g',[.06,.52]);
const O=[['PI','Priya Iyer','MIT-1042','8m ago','3 items','₹1,950.00',1,1],['RK','Rohan Khanna','MIT-1041','32m ago','1 item','₹650.00',1],['MS','Maya Singh','MIT-1039','2h ago','2 items','₹1,280.00',1],['SQ','Sana Qureshi','MIT-1038','3h ago','1 item','₹480.00',1],['AN','Aarav Nair','MIT-1036','Yesterday','2 items','₹1,100.00',0]];
O.forEach((o,i)=>add('o'+i,`<div class="row" style="height:100%"><div class="av"><b>${o[0]}</b></div><div class="f"><h3>${o[1]}${o[7]?'<span class="new">New</span>':''}</h3><p><span class="id">${o[2]}</span> · ${o[3]} · ${o[4]}</p></div><div class="am num"><b>${o[5]}</b><i class="${o[6]?'act':''}">${o[6]?'Pack and ship':'Paid · Shipped'}</i></div></div>`,'g',[.06,.52]));
add('pay',`<div class="row" style="height:100%"><div class="av">${IC.landmark}</div><div class="f"><p style="margin:0">Payouts</p><h3 style="font-size:1.4em">Settles to your bank via Razorpay</h3></div></div>`,'g',[0,1],[.66,.9]);
add('store',`<div style="padding:1.6em"><svg viewBox="0 0 283 168" style="width:100%;display:block;border-radius:1.2em"><rect width="283" height="168" fill="#1F6F5C"/><circle cx="60" cy="150" r="78" fill="#2B8570"/><g transform="translate(34 62)"><path d="M0 0h50v44a14 14 0 0 1-14 14H14A14 14 0 0 1 0 44Z" fill="#F3EBDE"/><path d="M50 10h7a13 13 0 0 1 0 28h-7" fill="none" stroke="#F3EBDE" stroke-width="7"/><g fill="#1F6F5C"><circle cx="13" cy="14" r="2.2"/><circle cx="30" cy="22" r="2.6"/><circle cx="18" cy="37" r="2"/><circle cx="38" cy="42" r="2.3"/><circle cx="40" cy="10" r="1.7"/></g></g><g transform="translate(122 76)"><path d="M0 0h62a31 31 0 0 1-22 40v4H22v-4A31 31 0 0 1 0 0Z" fill="#E2A15C"/><path d="M0 0h62l-1 7H1Z" fill="#C98543"/></g><g transform="translate(216 46)"><path d="M10 0h16v14c14 8 16 22 12 38-3 14-9 22-20 22S1 66-2 52c-4-16-2-30 12-38Z" fill="#9FB8D9"/><path d="M-3 36h42v8H-2Z" fill="#54759F"/></g></svg><div class="row" style="padding-top:1.4em"><div class="f"><h3>Your shop</h3><p>58 products live</p></div><b style="font-size:1.4em;color:var(--cobalt)">Open</b></div></div>`,'g',[0,1],[.7,.94]);
// browser furniture
add('chrome','','',[0,.6],[.12,.5]);
add('lights','<svg viewBox="0 0 52 12" class="ic"><circle cx="6" cy="6" r="6" fill="#EC6A5E"/><circle cx="26" cy="6" r="6" fill="#F4BF4F"/><circle cx="46" cy="6" r="6" fill="#61C554"/></svg>','',[0,.6],[.3,.55]);
add('time','9:41','nl num',[0,.4],[0,.2]);
add('batt','<svg viewBox="0 0 27 13" class="ic"><rect x=".5" y=".5" width="22" height="12" rx="3.6" fill="none" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="19" height="9" rx="2.2" fill="currentColor"/><path d="M24.5 4.5v4c1.5-.6 1.5-3.400 0-4Z" fill="currentColor" opacity=".6"/></svg>','',[0,.4],[0,.2]);
// nav
add('bar','','',[0,1],[.3,.46]);
add('side','','',[0,1],[.2,.36]);
add('active','','',[0,1],[.72,.9]);
add('word',WORD,'',[0,1],[.6,.8]);
add('find',`<div class="row" style="height:100%;padding:0 1.2em;gap:.8em"><span style="width:1.6em;height:1.6em;color:var(--t3)">${IC.search}</span><span class="sm">Search</span></div>`,'g',[0,1],[.68,.86]);
const NAV=[['Home','house'],['Orders','clipboard-list'],['Products','package'],['Settlements','wallet'],['Purchases','shopping-cart'],['Customers','users'],['Coupons','ticket-percent'],['Finance','landmark'],['Insights','chart-column'],['POS metrics','receipt'],['Plan','credit-card'],['Settings','settings']];
add('mi',IC.ellipsis,'',[0,1],[.3,.42]);
add('ml','More','nl',[0,1],[.08,.2]);
for(let i=NAV.length-1;i>=0;i--){const more=i>3,up=[.23+i*.023,.68+i*.024];
 for(const n of ['ni','nl']){const o=add(n+i,n==='ni'?IC[NAV[i][1]]:NAV[i][0],n==='nl'?'nl':'',up,more?(n==='ni'?[up[0]+.1,up[0]+.2]:[up[1]-.16,up[1]]):up);
  o.wx=[.08,.42];o.col=[.4,.6];if(n==='nl'&&!more)o.dip=[.06,.16,up[1]-.2,up[1]-.04]}}
add('home2','','',[0,.4],[0,.2]);
add('island','<div class="nl" id="url" style="height:100%;display:grid;place-items:center;font-size:1.25em;color:#4C4843;font-weight:600">mypopup.shop/dashboard</div>','g',[0,.62]);
const by=Object.fromEntries(parts.map(p=>[p.name,p]));
for(const n of ['top','shop','dom','i1','i2','sl','amt','cnt','spark'])by[n].col=[.2,.31];by.mi.wx=by.ml.wx=[.08,.42];by.island.col=[.16,.34];
for(const n of ['time','batt','home2','island']){by[n].el.style.pointerEvents='none';scr.append(by[n].el)}scr.append($('#hb'));
const btns=[[-2.5,120,4,32],[-2.5,178,4,62],[-2.5,252,4,62],[391.500,200,4,100]].map(b=>{const e=document.createElement('div');e.className='btn';dev.prepend(e);return{e,b}});

/* ---- layout ---- */
let L={},p=0,v=0,target=0,raf=0,drag=null;
const ctx=document.createElement('canvas').getContext('2d');
const tw=(s,f)=>{ctx.font=`600 ${f}px "Plus Jakarta Sans"`;return ctx.measureText(s).width};
function measure(){
 const W=stage.clientWidth,H=stage.clientHeight,small=innerWidth<820,gut=small?16:clamp(W*.04,24,56);
 let a={},b={};
 story.style.width='';
 if(small){
  const w=W-2*gut,h=H-4;
  a={x:gut,y:0,w,h,s:w/393,bez:0,r:28,sr:28};
  const s=Math.min(.6,h/700);b={x:gut,y:0,w:1120*s,h:Math.min(h,760*s),s};
 }else{
  const ww=Math.min(W-2*gut-20,1320),x0=(W-ww)/2-6,h=Math.min(H-16,820),s=h/874;
  const y=(H-h)/2;
  a={x:x0+Math.min(W*.05,70),y,w:415*s,h,s,bez:11*s,r:62*s,sr:51*s};
  const bs=Math.min(1,h/690,ww/1080);b={x:x0,y,w:ww,h,s:bs};
  const sx=a.x+a.w+clamp(W*.075,72,120);story.style.left=sx+'px';story.style.width=Math.min(520,W-sx-gut)+'px';story.style.maxHeight=H+'px';story.style.overflowY=story.scrollHeight>H+2?'auto':'visible';
  story.style.top=Math.max(0,(H-story.offsetHeight)/2)+'px';
 }
 b.bez=0;b.r=b.sr=14;
 L={W,H,small,gut,a,b};
 stage.classList.toggle('small',small);layHome();render();
 $('#room').style.width=(small?b.x+b.w+gut:W)+'px';
}
function place(q,inner){
 const {a,b,small}=L,S=a.s,Z=b.s;
 const PW=inner/S,P0=393,PH=(a.h-2*a.bez)/S,T=small?8:56, WW=inner/Z,WH=b.h/Z;
 // helper: set(name, phone[x,y,w,h,fs,color,bg,r,opacity], web[...])
 const F=(q,k)=>({x:q[0]*k,y:q[1]*k,w:q[2]*k,h:q[3]*k,fs:(q[4]||10)*k,c:q[5],bg:q[6],r:(q[7]||0)*k,o:q[8]??1});
 const set=(n,A,B)=>{const o=by[n];if(!o)return;o.A=F(A,S);o.B=F(B,Z)};
 const CR='#FFF6E9',INK='#111111',MU='#67635F',CO='#2340E8',WT='#FFFFFF',CC='#FFFFFF00',ST=view==='popup'&&z>.45?CR:INK;
 // web columns
 const full=b.w/Z,g=full>1250?40:28,sb=220,open=1,vis=seg([.06,.52],q),side=seg([.6,.92],q),mx=sb*open+g,mw=Math.min(WW-mx-g,1280),rc=clamp((full-sb-2*g)*.32,250,315),lw=mw-(rc+24)*side,rx=mx+lw+24,c=42;
 set('top',[0,0,PW,T+186,10,INK,CO,0],[mx,c+88,lw,138,10,INK,WT,16]);
 set('mark',[16,T+4,40,40],[mx,c+24,40,40]);
 set('shop',[66,T+7,170,22,17,CR],[mx+52,c+26,170,22,18,INK]);
 set('dom',[66,T+28,240,18,12.5,'#D6DAF8'],[mx+52,c+49,260,18,13.5,MU]);
 set('i1',[PW-84,T+13,22,22,10,CR],[mx+mw-66,c+34,19,19,10,INK]);
 set('i2',[PW-40,T+13,22,22,10,CR],[mx+mw-26,c+34,19,19,10,INK]);
 set('sl',[16,T+68,160,20,15,CR],[mx+20,c+107,160,20,14.5,'#4C4843']);
 set('amt',[16,T+92,300,50,43,CR],[mx+20,c+133,300,46,39,INK]);
 by.amt.el.style.fontWeight=800;by.amt.el.style.letterSpacing='-.03em';by.cnt.el.style.fontWeight=400;by.sl.el.style.fontWeight=400;by.dom.el.style.fontWeight=400;
 set('cnt',[16,T+151,360,20,13.5,CR],[mx+20,c+192,400,20,14,'#4C4843']);
 set('spark',[PW-106,T+96,90,36,10,CR],[mx+lw-150,c+112,130,44,10,CO]);
 let y=T+186; const tk=(lw-10)/2;
 set('v1',[16,y+16,(PW-42)/2,58,10,INK,CC,0],[mx,c+238,tk,82,10,INK,WT,16]);
 set('v2',[26+(PW-42)/2,y+16,(PW-42)/2,58,10,INK,CC,0],[mx+tk+10,c+238,tk,82,10,INK,WT,16]);
 set('alert',[16,y+88,PW-32,66,10,INK,CR,16],[mx,c+332,lw,66,10,INK,WT,16]);
 set('oh',[16,y+176,PW-32,26],[mx,c+420,lw,26]);
 set('list',[0,y+206,PW,70*5,10,INK,WT,0],[mx,c+452,lw,66*5,10,INK,WT,16]);
 O.forEach((_,i)=>set('o'+i,[16,y+206+i*70,PW-32,70],[mx+16,c+452+i*66,lw-32,66]));
 set('pay',[rx+30,c+88,rc,78,10,INK,WT,16,0],[rx,c+88,rc,78,10,INK,WT,16]);
 const sh=(rc-32)*.594+90;set('store',[rx+30,c+178,rc,sh,10,INK,WT,16,0],[rx,c+178,rc,sh,10,INK,WT,16,1]);
 // padded cards: animate padding with the box
 pads={v1:[0,8,16,14],v2:[0,8,16,14],alert:[14,0,18,0],pay:[0,0,16,0]};
 // furniture
 set('chrome',[0,0,PW,42,10,INK,'#F3EBDE',0,0],[0,0,WW,42,10,INK,'#F3EBDE',0,1]);
 set('lights',[16,15,52,12,10,INK,CC,0,0],[16,15,52,12]);
 set('time',[52,19,50,20,16,ST,CC,0,small?0:1],[52,14,50,20,16,INK,CC,0,0]);
 set('batt',[PW-81,22,27,13,10,ST,CC,0,small?0:1],[WW-60,14,27,13,10,INK,CC,0,0]);
 set('island',[(PW-124)/2,small?-50:12,124,36,10,INK,small?WT:'#000000',18,small?0:1],[(WW-330)/2,8,330,26,10,INK,WT,8]);
 const tb=small?66:84,ty=PH-tb;
 set('bar',[0,ty,PW,tb+40,10,INK,WT,0],[0,ty*S/Z,WW,(tb+40)*S/Z,10,INK,WT,0,0]);
 set('home2',[(PW-138)/2,PH-13,138,5,10,INK,small?CC:INK,3],[(WW-138)/2,WH,138,5,10,INK,INK,3,0]);
 set('side',[sb*(vis-1)*Z/S,c*Z/S,sb*Z/S,PH,10,INK,CR,0,0],[sb*(vis-1),c,sb,WH-c,10,INK,CR,0,1]);
 set('word',[24*Z/S,(c+27)*Z/S,82*Z/S,22.5*Z/S,10*Z/S,INK,CC,0,0],[24,c+27,82,22.500]);
 set('find',[12*Z/S,(c+72)*Z/S,196*Z/S,38*Z/S,10*Z/S,INK,WT,12*Z/S,0],[12,c+72,196,38,10,INK,WT,12,1]);
 const cw=P0/5,ny=c+120,rh=clamp((WH-ny-10)/12,32,39);
 set('active',[12*Z/S,ny*Z/S,196*Z/S,(rh-2)*Z/S,10,INK,'#EDF0FD',12*Z/S,0],[12,ny,196,rh-2,10,INK,'#EDF0FD',12,1]);
 NAV.forEach(([t],i)=>{const k=Math.min(i,4),cx=cw*(k+.5),col=i?MU:CO,o=i>3?0:1;
  set('ni'+i,[cx-12,ty+9,24,24,10,col,CC,0,o],[24,ny+(rh-2)/2-9.5,19,19,10,i?'#4C4843':CO]);
  const fw=tw(t,10.5);
  set('nl'+i,[cx-fw/2,ty+38,fw,12,10.5,col,CC,0,o],[54,ny+i*rh+(rh-2)/2-7.5,130,15,14.5,i?'#4C4843':CO]);
  by['ni'+i].B.y=(ny+i*rh+(rh-2)/2-9.5)*Z;
 });
 const mc=cw*4.5,mfw=tw('More',10.5),my=(ny+4*rh)*Z/S;
 set('mi',[mc-12,ty+9,24,24,10,MU],[24,ny+4*rh+8,19,19,10,MU,CC,0,0]);
 set('ml',[mc-mfw/2,ty+38,mfw,12,10.5,MU],[54,ny+4*rh+10,40,15,14.5,MU,CC,0,0]);
}
let pads={};
function seg(w,q){return ease(clamp((q-w[0])/(w[1]-w[0])))}
function render(){
 const {a,b,small}=L;if(!a)return;const q=p,qe=q;
 const t=ease(clamp(q));
 const x=lerp(a.x,b.x,qe),w=lerp(a.w,b.w,qe),h=lerp(a.h,b.h,t),y=lerp(a.y,b.y,t);
 const bz=a.bez*(1-seg([0,.45],q)),r=lerp(a.r,b.r,t);
 const sh=`0 ${lerp(24,30,t)}px ${lerp(48,70,t)}px -18px ${view==='popup'?'rgba(20,39,153,.38)':'rgba(20,30,30,.34)'},0 0 0 1px rgba(17,17,17,${lerp(.0,.10,t)})`;
 dev.style.cssText=`transform:translate(${x}px,${y}px);width:${w}px;height:${h}px;border-radius:${r}px;background:${small?'none':'#0b0b0d'};box-shadow:${small?'none':sh}`;
 scr.style.cssText=`transform:translate(${bz}px,${bz}px);width:${w-2*bz}px;height:${h-2*bz}px;border-radius:${small?0:Math.max(0,r-bz)}px;overflow:${small?'visible':'hidden'};background:${small?'none':'#FFC531'}`;
 zoom(w-2*bz,h-2*bz,Math.max(0,r-bz),small?sh:'none',view==='popup'?mix('#FFFFFF','#FFF6E9',seg([.04,.3],q)):APPS[view]?.tint||'#fff');
 place(clamp(q),w-2*bz);
 const bo=small?0:1-seg([0,.3],q),k=a.s;
 for(const{e,b:B}of btns){const right=B[0]>0;e.style.cssText=`transform:translate(${right?w-1.5*k:-2.5*k}px,${B[1]*k}px);width:${B[2]*k}px;height:${B[3]*k}px;opacity:${bo}`}
 for(const o of parts){const{A,B,el}=o;if(!A)continue;const u=seg(o.win,q),f=o.fade===o.win?u:seg(o.fade,q),s=el.style,ux=o.wx?seg(o.wx,q):u,uc=o.col?seg(o.col,q):u;
  let op=lerp(A.o,B.o,f);if(o.dip)op*=1-seg([o.dip[0],o.dip[1]],q)*(1-seg([o.dip[2],o.dip[3]],q));s.visibility=op<.01?'hidden':'visible';if(op<.01)continue;
  s.opacity=op;s.transform=`translate(${lerp(A.x,B.x,ux)}px,${lerp(A.y,B.y,u)}px)`;s.width=lerp(A.w,B.w,u)+'px';s.height=lerp(A.h,B.h,u)+'px';s.fontSize=lerp(A.fs,B.fs,u)+'px';
  if(A.c)s.color=mix(A.c,B.c||A.c,uc);
  if(A.bg||B.bg)s.background=mix(A.bg||'#FFFFFF00',B.bg||'#FFFFFF00',uc);
  s.borderRadius=lerp(A.r,B.r,u)+'px';
  const pd=pads[o.name];if(pd){const g=lerp(k,b.s,u);s.padding=`${lerp(pd[1],pd[3],u)*g}px ${lerp(pd[0],pd[2],u)*g}px`}
 }
 // phone list dividers sit under each row; they stay for the web list
 for(let i=0;i<O.length;i++)by['o'+i].el.style.boxShadow=i<O.length-1?'inset 0 -1px 0 #E7DFD3':'none';
 by.bar.el.style.boxShadow='inset 0 1px 0 #E7DFD3';by.side.el.style.boxShadow='inset -1px 0 0 #E7DFD3';
 $('#url').style.opacity=seg([.38,.62],q);
 const so=small||view!=='popup'?1:1-clamp(q*6);story.style.opacity=so;story.style.transform=small?'':`translateX(${q*150}px)`;story.style.visibility=so<=0?'hidden':'visible';
 const gv=!small&&view==='popup'&&z>.97;grip.style.display=gv?'':'none';grip.style.transform=`translate(${x+w-28}px,${y+h/2-66}px)`;
 $('#thumb').style.transform=`translateX(${clamp(q)*100}%)`;
 grip.setAttribute('aria-valuenow',Math.round(clamp(q)*100));grip.setAttribute('aria-valuetext',q<.5?'iPhone':'Web dashboard');
 stage.classList.toggle('pan',small&&q>.98);
 $('#hb').style.display=small||view==='home'||q>.02?'none':'';
}
function caption(){const m=L.small,n=target;let t='';
 $('.seg').hidden=view!=='popup';$('.pager').hidden=!APPS[view]?.shots;document.body.classList.toggle('note',!!note);
 if(note)t=note;
 else if(view==='home')t='';
 else if(view==='popup')t=n?(m?'Swipe across it. The four tabs became the sidebar, and everything under More got its own row.':'Same home feed, wider page. The four tabs became the sidebar, and everything under More got its own row.'):(m?'Switch to Web to open the app out.':'Drag the right edge of the phone to open it out.');
 else{const S=APPS[view].shots;t=S[shot].want+'. '+S[shot].note;$('#pn').textContent=`${shot+1} of ${S.length}`;$('#pv').disabled=!shot;$('#nx').disabled=shot===S.length-1}
 if($('#cap').textContent!==t)$('#cap').textContent=t;
 $('#b0').setAttribute('aria-pressed',!n);$('#b1').setAttribute('aria-pressed',!!n)}
/* ---- home screen, opening and closing apps ---- */
let view='home',z=0,zv=0,zt=0,zr=0,shot=0,note='',origin=null,after=null;
home.innerHTML=`<div class="wall" aria-hidden="true">Mayank<br>Gandhi</div>
 <button class="wid" data-app="popup" aria-label="Open Popup"><span>${APPS.popup.h1.replaceAll('#2340E8','#FFF6E9')}</span><b>One shop, at the stall and online</b></button>`
 +Object.entries(APPS).map(([k,a],i)=>`<button class="app" data-app="${k}" style="left:${2+i*9.63}em"><span class="i"><img src="${a.icon}" alt=""></span><b>${a.name}</b></button>`).join('')
 +`<nav class="dock" aria-label="Contact">${CONTACT.phone?`<a href="tel:${CONTACT.phone}" aria-label="Call" style="background:#1FA94C">${IC.phone}</a>`:`<button id="call" class="todo" aria-label="Call, number needed">${IC.phone}</button>`}
 <a href="mailto:${CONTACT.email}" target="_blank" rel="noopener noreferrer" aria-label="Email" style="background:#1674EA">${IC.mail}</a>
 <a class="in" href="${CONTACT.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style="background:#0A66C2"><b>in</b></a>
 <a href="${CONTACT.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" style="background:#17191d"><svg viewBox="0 0 24 24"><path fill="#fff" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></a></nav>`;
function layHome(){const{a,small}=L,S=a.s;home.style.fontSize=S*10+'px';const T=small?.4:7.4;
 home.querySelector('.wid').style.top=T+'em';home.querySelectorAll('.app').forEach(e=>e.style.top=T+18.2+'em');
 home.querySelector('.wall').style.display=small?'none':'';home.querySelector('.wall').style.bottom='1.18em';
 shots.style.fontSize=S*10+'px';if(APPS[view]?.shots)requestAnimationFrame(()=>shots.scrollLeft=shot*shots.clientWidth)}
function zoom(W,H,r,sh,bg){
 const e=clamp(z),o=origin||home.querySelector('.app'),box=o.classList.contains('wid')?o:o.querySelector('.i'),k=home.offsetWidth?1:1;
 let ox=0,oy=0,n=box;while(n&&n!==home){ox+=n.offsetLeft;oy+=n.offsetTop;n=n.offsetParent}
 const ow=box.offsetWidth,oh=box.offsetHeight,or=o.classList.contains('wid')?26*L.a.s:14.5*L.a.s;
 const on=z>.001;app.style.display=on?'':'none';home.style.visibility=z>.995?'hidden':'visible';
 home.style.opacity=1-clamp(e*1.5-.3);home.style.transform=L.small?'':`scale(${1-.1*e})`;home.style.transformOrigin='50% 50%';home.style.width=(L.a.w-2*L.a.bez)+'px';
 box.style.visibility=on?'hidden':'';
 const w=lerp(ow,W,z),h=lerp(oh,H,z);
 app.style.transform=`translate(${lerp(ox,0,z)}px,${lerp(oy,0,z)}px)`;app.style.width=w+'px';app.style.height=h+'px';app.style.borderRadius=lerp(or,r,e)+'px';app.style.background=bg;app.style.boxShadow=sh==='none'||e<.5?'none':sh;
 for(const c of [pop,shots]){c.style.width=W+'px';c.style.height=H+'px';c.style.transform=z===1?'none':`scale(${w/W})`}
 ov.style.opacity=1-clamp((e-.08)/.34);ov.style.fontSize=L.a.s*10+'px';
}
function ztick(now){const dt=Math.min(.032,(now-ztick.l)/1000||.016);ztick.l=now;const K=zt?150:210,D=zt?21:29;
 for(let i=0;i<4;i++){zv+=((zt-z)*K-zv*D)*dt/4;z+=zv*dt/4}
 if(Math.abs(zt-z)<.0008&&Math.abs(zv)<.01){z=zt;zv=0;zr=0;render();if(after){const f=after;after=null;f()}return}
 render();zr=requestAnimationFrame(ztick)}
function zgo(n,f){zt=n;after=f||null;if(calm.matches){z=n;zv=0;render();f&&f();return}if(!zr){ztick.l=performance.now();zr=requestAnimationFrame(ztick)}}
function tell(v){const a=APPS[v]||HOME;
 story.innerHTML=`<div class="head">${v==='home'?'':`<button class="back">${IC['chevron-left']}All apps</button>`}<h1 tabindex="-1" class="${a.logo?'logo':''}" ${a.logo?`aria-label="${a.name}"`:''}>${a.h1||a.name}</h1><p class="lede">${a.lede}</p><p class="when">${a.when}</p></div>`
 +(v==='home'?'':`<div class="det"><dl><dt>I chose</dt><dd>${a.chose}</dd><dt>I gave up</dt><dd>${a.gave}</dd><dt>The number</dt><dd class="n">${a.number}</dd></dl>${a.cta||''}</div>`);
 story.classList.remove('in');void story.offsetWidth;story.classList.add('in');
 story.querySelector('.back')?.addEventListener('click',()=>open('home'));
 $('#go')?.addEventListener('click',()=>{go(1);grip.focus({preventScroll:true})})}
function dress(v){const a=APPS[v];pop.style.display=v==='popup'?'':'none';shots.style.display=a.shots?'':'none';shot=0;
 if(a.shots){shots.innerHTML=a.shots.map((s,i)=>s.src?`<div class="shot has"><img src="${s.src}" alt="${a.name}: ${s.want}"></div>`:`<div class="shot" style="--sb:${a.tint}"><div><em>Screenshot needed</em><h2>${s.want}</h2><p>${s.note}</p></div></div>`).join('');shots.scrollLeft=0}
 const o=origin;ov.innerHTML=o.classList.contains('wid')?`<div class="wid">${o.innerHTML}</div>`:`<img src="${a.icon}" alt="">`}
function open(to,o={}){
 if(to===view){if(to==='popup'&&o.web!=null)go(o.web?1:0);return}
 if(to==='home'){if(view==='popup'&&(p>.03||target)){go(0,null,()=>open('home',o));return}
  const finish=()=>{const b=origin;view='home';document.body.dataset.v='home';zEnd();if(!o.quiet&&b)b.focus({preventScroll:true})};
  note='';closing=true;tell('home');document.body.dataset.v='home';measure();setHash('home');$('.seg').hidden=true;$('.pager').hidden=true;$('#cap').textContent='';home.inert=false;app.inert=true;zgo(0,finish);return}
 note='';const jump=view!=='home'&&z>.5;origin=o.from||home.querySelector(`.app[data-app=${to}]`);home.querySelectorAll('.i,.wid').forEach(e=>e.style.visibility='');
 if(view==='popup'){cancelAnimationFrame(raf);raf=0;p=0;v=0;target=0}
 view=to;closing=false;document.body.dataset.v=to;dress(to);tell(to);home.inert=true;app.inert=false;measure();caption();setHash(to);if(L.small)scrollTo(0,0);
 const done=()=>{if(o.web)go(1)};if(jump){z=1;render();done()}else zgo(1,done);
 if(!o.quiet)$('#story h1').focus({preventScroll:true})}
let closing=false;
function zEnd(){closing=false;render();caption()}
function setHash(v){try{history.replaceState(null,'',v==='home'?'#':'#'+v)}catch(e){}}
home.addEventListener('click',e=>{const b=e.target.closest('[data-app]');if(b)return open(b.dataset.app,{from:b});
 if(e.target.closest('#call')){note='Call needs your phone number, Mayank. Add it to CONTACT and this button will dial.';caption();if(L.small)measure()}});
$('#me').onclick=()=>open('home');$('#hb').onclick=()=>open('home');
shots.addEventListener('scroll',()=>{const n=clamp(Math.round(shots.scrollLeft/shots.clientWidth),0,(APPS[view]?.shots?.length||1)-1);if(n!==shot&&z>.9&&!closing){shot=n;caption()}});
const turn=d=>{const n=shot+d;shots.scrollTo({left:n*shots.clientWidth,behavior:calm.matches?'auto':'smooth'})};
$('#pv').onclick=()=>turn(-1);$('#nx').onclick=()=>turn(1);
addEventListener('keydown',e=>{if(e.defaultPrevented||closing)return;if(e.key==='Escape'){if(view==='popup'&&target)go(0);else if(view!=='home')open('home')}
 else if(APPS[view]?.shots&&document.activeElement!==shots){if(e.key==='ArrowRight'&&!$('#nx').disabled)turn(1);if(e.key==='ArrowLeft'&&!$('#pv').disabled)turn(-1)}});
function route(q){const[a,w]=location.hash.slice(1).split('/');if(APPS[a])open(a,{quiet:q,web:w==='web'});else if(view!=='home')open('home',{quiet:q})}
addEventListener('hashchange',()=>route(false));
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let last=0;
function tick(now){const dt=Math.min(.032,(now-last)/1000||.016);last=now;
 // slightly under-damped spring; opening is slower than closing
 const K=target?46:62,D=target?12.6:15;
 for(let i=0;i<4;i++){v+=((target-p)*K-v*D)*dt/4;p+=v*dt/4}
 if(Math.abs(target-p)<.0006&&Math.abs(v)<.004){p=target;v=0;raf=0;render();if(landed){const f=landed;landed=null;f()}return}
 render();raf=requestAnimationFrame(tick)}
let landed=null;
function go(n,kick,f){landed=f||null;target=n;grip.classList.remove('hint');caption();if(!n)stage.scrollTo({left:0,behavior:'auto'});
 if(calm.matches){p=n;v=0;render();f&&f();return}
 if(kick!=null)v=kick;if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
$('#b0').onclick=()=>go(0);$('#b1').onclick=()=>go(1);
grip.addEventListener('pointerdown',e=>{grip.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);raf=0;v=0;drag={x:e.clientX,p,moved:0,lx:e.clientX,lt:e.timeStamp,vel:0};grip.classList.add('on');grip.classList.remove('hint')});
grip.addEventListener('pointermove',e=>{if(!drag)return;const span=(L.b.x+L.b.w)-(L.a.x+L.a.w);drag.moved=Math.max(drag.moved,Math.abs(e.clientX-drag.x));
 p=clamp(drag.p+(e.clientX-drag.x)/span);const dt=e.timeStamp-drag.lt;if(dt>0){drag.vel=lerp(drag.vel,(e.clientX-drag.lx)/span/dt*1000,.5);drag.lx=e.clientX;drag.lt=e.timeStamp}
 target=p>.5?1:0;caption();render()});
const end=()=>{if(!drag)return;const d=drag;drag=null;grip.classList.remove('on');if(d.moved<5)return go(d.p<.5?1:0);go(p+d.vel*.18>.5?1:0,clamp(d.vel,-4,4))};
grip.addEventListener('pointerup',end);grip.addEventListener('pointercancel',end);
grip.addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowRight'||k==='ArrowUp'||k==='End')go(1);else if(k==='ArrowLeft'||k==='ArrowDown'||k==='Home')go(0);else if(k==='Enter'||k===' ')go(target?0:1);else return;e.preventDefault()});
addEventListener('resize',()=>{measure();caption()});
document.body.dataset.v='home';app.inert=true;tell('home');measure();caption();route(true);document.fonts.ready.then(measure);
