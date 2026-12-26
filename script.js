const $=id=>document.getElementById(id);
const CATS={Tractors:'🚜',Tillers:'⚙️',Sprayers:'💦',Harvesters:'🌾',Irrigation:'🚿',Labour:'👩‍🌾',Storage:'📦'};
let items=[
{n:'Mahindra 575 Tractor',c:'Tractors',p:1800,d:1.2,o:'Murugan K'},
{n:'Rotary Tiller',c:'Tillers',p:700,d:0.8,o:'Selvi R'},
{n:'Power Sprayer 16L',c:'Sprayers',p:250,d:2.1,o:'Anand P'},
{n:'Paddy Combine Harvester',c:'Harvesters',p:3500,d:3.4,o:'Kumar S'},
{n:'Diesel Water Pump 5HP',c:'Irrigation',p:400,d:1.9,o:'Lakshmi V'},
{n:'Drip Irrigation Kit',c:'Irrigation',p:300,d:4.2,o:'Raja M'},
{n:'Skilled Harvest Team (5)',c:'Labour',p:2500,d:2.7,o:'Gopal T'},
{n:'Cold Storage Space (1 ton)',c:'Storage',p:200,d:4.8,o:'Co-op Society'},
{n:'John Deere 5050 Tractor',c:'Tractors',p:2200,d:5.6,o:'Bala J'},
{n:'Mini Tiller',c:'Tillers',p:450,d:3.1,o:'Meena D'}];
let cat='All',user=null;
const clean=id=>$(id).value.replace(/[<>"]/g,'').trim();
const S={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
let mode='L';
function tab(m){mode=m;$('tL').classList.toggle('on',m=='L');$('tR').classList.toggle('on',m=='R');$('regF').classList.toggle('hide',m=='L');$('go').textContent=m=='L'?'Login':'Create account';$('err').textContent=''}
$('tL').onclick=()=>tab('L');$('tR').onclick=()=>tab('R');
$('go').onclick=()=>{
 const ph=$('ph').value.trim(),pw=$('pw').value;
 if(!/^\d{10}$/.test(ph))return $('err').textContent='Enter a valid 10-digit mobile number.';
 if(pw.length<4)return $('err').textContent='Password must be at least 4 characters.';
 if(mode=='R'&&!clean('name'))return $('err').textContent='Please enter your name.';
 user={name:clean('name')||'Farmer '+ph.slice(-4),vil:clean('vil'),ph,addr:clean('adr')||clean('vil')||'Address not added'};
 S.set('fs_user',JSON.stringify(user));enter()};
$('out').onclick=()=>{S.del('fs_user');user=null;items=items.filter(i=>!i.mine);['name','vil','adr','ph','pw'].forEach(i=>$(i).value='');$('app').classList.add('hide');$('login').classList.remove('hide')};
function enter(){$('login').classList.add('hide');$('app').classList.remove('hide');user.ph=user.ph||'Not added';user.addr=user.addr||user.vil||'Address not added';$('hi').textContent='👋 '+user.name;
 if(!items.some(i=>i.mine))items.unshift({n:'Mahindra Tractor',c:'Tractors',p:1800,d:0,o:user.name,mine:true},{n:'Mini Sprayer',c:'Sprayers',p:250,d:0,o:user.name,mine:true});setRole('renter')}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2600)}
function chips(){$('chips').innerHTML=['All',...Object.keys(CATS)].map(c=>`<button class="chip ${c==cat?'on':''}" data-c="${c}">${CATS[c]||'🌱'} ${c}</button>`).join('');
 document.querySelectorAll('#chips .chip').forEach(b=>b.onclick=()=>{cat=b.dataset.c;render()})}
function render(){
 const r=+$('rad').value,q=$('q').value.toLowerCase();
 $('rv').textContent=r;$('rl').textContent=r;chips();
 let l=items.filter(i=>!i.mine&&i.d<=r&&(cat=='All'||i.c==cat)&&i.n.toLowerCase().includes(q));
 l.sort($('sort').value=='p'?(a,b)=>a.p-b.p:(a,b)=>a.d-b.d);
 $('s1').textContent=l.length;$('s2').textContent=new Set(l.map(i=>i.o)).size;
 $('grid').innerHTML=l.length?l.map((i,k)=>`<div class="card"><div class="ph">${CATS[i.c]}</div><div class="cb"><span class="tag">${i.c}</span><h3>${i.n}</h3>
 <div class="meta"><span>👤 ${i.o}</span><span>📍 ${i.d} km</span></div><div class="price">₹${i.p}<small style="color:var(--mut);font-weight:400"> /day</small></div>
 <button class="btn" data-n="${i.n}" data-o="${i.o}">Request to rent</button></div></div>`).join(''):'<div class="empty" style="grid-column:1/-1">🌱 Nothing within this radius. Try widening the distance or category.</div>';
 document.querySelectorAll('.card .btn').forEach(b=>b.onclick=()=>openReq(items.find(i=>!i.mine&&i.n==b.dataset.n&&i.o==b.dataset.o)))}
['rad','q','sort'].forEach(i=>$(i).oninput=render);
$('reset').onclick=()=>{$('rad').value=5;$('q').value='';$('sort').value='d';cat='All';render()};
$('mc').innerHTML=Object.keys(CATS).map(c=>`<option>${c}</option>`).join('');
$('add2').onclick=()=>$('modal').classList.remove('hide');$('mx').onclick=()=>$('modal').classList.add('hide');
$('ms').onclick=()=>{const n=clean('mn'),p=+$('mp').value;
 if(!n||p<=0)return $('me').textContent='Enter a name and a valid price.';
 items.unshift({n,c:$('mc').value,p,d:0,o:user.name,mine:true});$('me').textContent='';$('mn').value='';$('mp').value='';
 $('modal').classList.add('hide');erender();toast('🌿 Listing published to farmers within 5 km')};

const iso=o=>{const d=new Date();d.setDate(d.getDate()+o);return d.toLocaleDateString('en-CA')};
const fm=(d,a=0)=>{const x=new Date(d);x.setDate(x.getDate()+a);return x.toLocaleDateString('en-IN',{day:'numeric',month:'short'})};
function prof(n){let h=0;for(const ch of n)h=(h*31+ch.charCodeAt(0))%100000;return{name:n,ph:'9'+String(100000000+h*7919%899999999),addr:(h%90+1)+', '+['Anna Nagar','Mela Street','Temple Road','Canal Bank Road'][h%4]+', '+['Kuthalam','Pudupatti','Vayalur','Maruthur','Nallur'][h%5]}}
const R=(id,dir,n,c,who,st0,days,total,on,st)=>({id,dir,n,c,other:prof(who),start:iso(st0),days,total,on:iso(on),st});
let rents=[R(1,'out','Rotary Tiller','Tillers','Selvi R',1,2,1400,-1,'Approved'),R(2,'out','Power Sprayer 16L','Sprayers','Anand P',3,1,250,0,'Pending'),R(3,'out','Mini Tiller','Tillers','Meena D',-1,3,1350,-3,'In Use'),R(4,'out','Diesel Water Pump 5HP','Irrigation','Lakshmi V',-9,3,1200,-12,'Completed'),R(5,'out','Paddy Combine Harvester','Harvesters','Kumar S',-5,1,3500,-7,'Rejected'),R(6,'in','Mahindra Tractor','Tractors','Ravi N',2,2,3600,0,'Pending'),R(7,'in','Mini Sprayer','Sprayers','Ganesh B',0,1,250,-2,'Approved'),R(8,'in','Mahindra Tractor','Tractors','Suresh A',-1,2,3600,-4,'In Use')];
let role='renter',sf='All',cur=null,vw='b';
const rtab=()=>role=='renter'?'out':'in';
function pend(){const n=rents.filter(r=>r.st=='Pending'&&r.dir=='in').length;$('mO').textContent='🚜 Owner'+(n?' ('+n+')':'')}
function setRole(m){role=m;sf='All';$('mR').classList.toggle('on',m=='renter');$('mO').classList.toggle('on',m=='owner');
 $('nB').textContent=m=='renter'?'🔎 Browse':'🚜 My Equipment';$('nR').textContent=m=='renter'?'📋 My Rentals':'📥 Rental Requests';
 $('rh').textContent=m=='renter'?'📋 My Rentals — equipment I am taking':'📥 Rental Requests — equipment I am giving';
 $('rp').textContent=m=='renter'?'You and the owner both see the same status, plus each other\'s address for pickup.':'You and the renter both see the same status, plus each other\'s address for handover.';view('b')}
function view(v){vw=v;const b=v=='b';$('browse').classList.toggle('hide',!(b&&role=='renter'));$('equip').classList.toggle('hide',!(b&&role=='owner'));$('rentals').classList.toggle('hide',b);$('nB').classList.toggle('on',b);$('nR').classList.toggle('on',!b);if(b){role=='renter'?render():erender()}else rrender();pend();window.scrollTo(0,0)}
$('nB').onclick=()=>view('b');$('nR').onclick=()=>view('r');$('mR').onclick=()=>setRole('renter');$('mO').onclick=()=>setRole('owner');
function erender(){const mine=items.filter(i=>i.mine);
 $('eg').innerHTML=mine.length?mine.map(i=>{const rr=rents.find(r=>r.dir=='in'&&r.n==i.n&&(r.st=='In Use'||r.st=='Approved')),pc=rents.filter(r=>r.dir=='in'&&r.n==i.n&&r.st=='Pending').length;
 return `<div class="card"><div class="ph">${CATS[i.c]}</div><div class="cb"><span class="tag">${i.c}</span><h3>${i.n}</h3><div class="price">₹${i.p}<small style="color:var(--mut);font-weight:400"> /day</small></div><div class="meta"><span class="st ${rr?'Pending':'Approved'}">${rr?'With '+rr.other.name:'Available'}</span><span>${pc?pc+' pending':''}</span></div></div></div>`}).join(''):'<div class="empty" style="grid-column:1/-1">You have not listed any equipment yet.</div>'}
function rrender(){const all=rents.filter(r=>r.dir==rtab());
 $('sf').innerHTML=['All','Pending','Approved','In Use','Completed','Rejected'].map(x=>`<button class="chip ${x==sf?'on':''}" data-s="${x}">${x} (${x=='All'?all.length:all.filter(r=>r.st==x).length})</button>`).join('');
 document.querySelectorAll('#sf .chip').forEach(b=>b.onclick=()=>{sf=b.dataset.s;rrender()});
 const me={name:user.name+' (You)',ph:user.ph,addr:user.addr},P=(t,p)=>`<div><small>${t}</small><b>👤 ${p.name}</b>📞 ${p.ph}<br>📍 ${p.addr}</div>`;
 const l=all.filter(r=>sf=='All'||r.st==sf);
 $('rlist').innerHTML=l.length?l.map(r=>{
  const out=r.dir=='out',ow=out?r.other:me,rn=out?me:r.other,s=r.st,end=fm(r.start,r.days),B=(a,t,n)=>`<button class="${n?'no':''}" data-a="${a}" data-i="${r.id}">${t}</button>`;
  const hint={Pending:out?`⏳ Waiting for ${ow.name} to approve your request.`:'⏳ Review this request, then approve or reject.',
   Approved:out?`📍 Collect from ${ow.addr} on ${fm(r.start)}, then tap Confirm pickup.`:`📍 ${rn.name} will collect from your address on ${fm(r.start)}.`,
   'In Use':out?`🚜 In use. Return to ${ow.addr} by ${end}.`:`🚜 With ${rn.name}. Expected back by ${end}.`,
   Completed:'✅ Returned. Rental closed.',Rejected:'❌ This request was not accepted.'}[s];
  const act=out?(s=='Pending'?B('cancel','Cancel request',1):s=='Approved'?B('pick','✔ Confirm pickup'):''):(s=='Pending'?B('ok','✔ Approve')+B('rej','✖ Reject',1):s=='In Use'?B('ret','✔ Confirm return'):'');
  const ap=['Approved','In Use','Completed'].includes(s),iu=s=='In Use'||s=='Completed';
  return `<div class="rc"><div class="ic">${CATS[r.c]}</div><div><h3>${r.n}</h3>
  <div class="det"><span>Dates<b>${fm(r.start)} – ${end}</b></span><span>Duration<b>${r.days} day${r.days>1?'s':''}</b></span><span>Total<b>₹${r.total}</b></span><span>Requested<b>${fm(r.on)}</b></span><span>ID<b>#FS${1000+r.id%9000}</b></span></div>
  <div class="pp">${P('OWNER · GIVING',ow)}${P('RENTER · TAKING',rn)}</div><div class="hint">${hint}</div>
  <div class="trk"><i class="d"></i>Requested<u></u><i class="${s=='Rejected'?'x':ap?'d':''}"></i>${s=='Rejected'?'Rejected':'Approved'}<u></u><i class="${iu?'d':''}"></i>In use<u></u><i class="${s=='Completed'?'d':''}"></i>Returned</div>
  ${act?`<div class="acts">${act}</div>`:''}</div><span class="st ${s.replace(' ','')}">${s}</span></div>`}).join(''):'<div class="empty">Nothing here yet 🌱</div>';
 document.querySelectorAll('.acts button').forEach(b=>b.onclick=()=>{const r=rents.find(x=>x.id==b.dataset.i),m={cancel:['Rejected','Request cancelled'],ok:['Approved','Approved. Renter can now collect'],rej:['Rejected','Request rejected'],pick:['In Use','Pickup confirmed. Owner notified'],ret:['Completed','Return confirmed. Rental closed']}[b.dataset.a];r.st=m[0];toast('✅ '+m[1]);rrender();pend()})}
function calc(){$('rt').textContent='₹'+(cur.p*Math.min(30,Math.max(1,Math.floor(+$('rn').value)||1)))}
function openReq(i){cur=i;$('rqn').innerHTML=i.n+' · '+i.o+' · ₹'+i.p+'/day<br>📍 Pickup: '+prof(i.o).addr;$('rd').min=$('rd').value=iso(0);$('rn').value=1;calc();$('rq').classList.remove('hide')}
$('rn').oninput=calc;$('rx').onclick=()=>$('rq').classList.add('hide');
$('rs').onclick=()=>{const d=Math.min(30,Math.max(1,Math.floor(+$('rn').value)||1)),id=Date.now();
 rents.unshift({id,dir:'out',n:cur.n,c:cur.c,other:prof(cur.o),start:$('rd').value>iso(0)?$('rd').value:iso(0),days:d,total:cur.p*d,on:iso(0),st:'Pending'});
 $('rq').classList.add('hide');view('r');toast('📨 Request sent to '+cur.o);
 setTimeout(()=>{const r=rents.find(x=>x.id==id);if(r&&r.st=='Pending'){r.st='Approved';toast('🎉 '+r.other.name+' approved. Check pickup address!');if(vw=='r'&&role=='renter')rrender()}},8000)};
try{const u=S.get('fs_user');if(u){user=JSON.parse(u);enter()}}catch(e){}