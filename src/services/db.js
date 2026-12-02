// Centralised local data service (localStorage). Replace this module with a Supabase adapter later.
import {useSyncExternalStore} from 'react';
const KEY='jk_demo_db_v3';
const pad=n=>String(n).padStart(2,'0');
export const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
export const today=()=>iso(new Date());
const plus=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)};
const uid=p=>p+'-'+Math.random().toString(36).slice(2,8).toUpperCase();
const hash=s=>{let x=5381;for(const c of 'jk$'+s)x=(x*33)^c.charCodeAt(0);return 'h'+(x>>>0).toString(16)}; // DEMO ONLY, not secure
export const fmt=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const now=()=>Date.now();

export const DEFAULT_HALL_IMAGES = {
  h1: '/images/halls/burhani.jpg',
  h2: '/images/halls/tayyebi.jpg',
  h3: '/images/halls/mohammedi.jpg',
  h4: '/images/halls/hakimi.jpg',
  h5: '/images/halls/tayyebi_2nd_floor.jpg',
};

function seed(){
  const hallImages = [
    '/images/halls/burhani.jpg',
    '/images/halls/tayyebi.jpg',
    '/images/halls/mohammedi.jpg',
    '/images/halls/hakimi.jpg',
    '/images/halls/tayyebi_2nd_floor.jpg',
  ];
  const halls=[
    ['Taiyebi Jamaat Khana (Saifee Nagar)',175,18000,'Saifee Nagar • Full Mawaid (175 Thaal capacity). Also available in Ground Floor (110 Thaal), First Floor Both Wings (70 Thaal), and One Wing (30 Thaal) partial configurations.'],
    ['Mohammadi Jamaat Khana (Saifee Nagar)',200,19000,'Saifee Nagar • Full Mawaid (200 Thaal capacity). Partial options available for Ground Floor (110 / 40 Thaal) and First Floor (110 / 40 Thaal).'],
    ['Burhani Hall (Saifee Nagar)',30,8000,'Saifee Nagar • Full Mawaid (30 Thaal capacity). Ideal for intimate family gatherings and milad dinners.'],
    ['Hakimi Hall (Saifee Nagar)',7,5000,'Saifee Nagar • Full Mawaid (7 Thaal capacity). Compact venue for small private ceremonies.'],
    ['Vajihi Mohallah Markaz',120,14000,'Vajihi Mohallah • Full Mawaid (120 Thaal capacity). Partial (80 Thaal) and Tutak (30 Thaal) configurations also available.'],
    ['Evan E Burhani (Noorani Nagar)',230,22000,'Noorani Nagar • Full Mawaid (230 Thaal capacity). Grandest capacity venue in Indore for large community weddings and events.'],
    ['Saifee Hall (Noorani Nagar)',35,8500,'Noorani Nagar • Full Mawaid (35 Thaal capacity). Well-suited for family celebrations and receptions.'],
    ['Hakimi Hall Private (Noorani Nagar)',20,6500,'Noorani Nagar • Full Mawaid (20 Thaal capacity). Private hall for solemn nikah and family dinners.'],
    ['Jamali Mawaid (Mhow Camp)',60,10000,'Mhow Camp • Full Mawaid (60 Thaal capacity). Spacious dining and community event hall.'],
    ['Fakhri Mawaid (Mhow Camp)',50,9500,'Mhow Camp • Full Mawaid (50 Thaal capacity). Comfortable hall for community gatherings.'],
    ['Hasanji Nagar Mawaid',150,16000,'Hasanji Nagar • Full Mawaid (150 Thaal capacity). Partial thaal-range options available on Upper and Lower sides.'],
    ['Burhani Mohallah Markaz (Paradise)',90,12000,'Burhani Mohallah Paradise • Full Mawaid (90 Thaal capacity). Partial configuration (45 Thaal) also available.'],
    ['Burhani Mohallah Mawaid (Siyaganj)',50,9500,'Burhani Mohallah (Siyaganj) • Full Mawaid (50 Thaal capacity).'],
    ['Evan-E-Mufaddal (Badri Baugh)',145,16000,'Husaini Mohallah (Badri Baugh) • Full Mawaid (145 Thaal capacity). Partial Option 1 (75 Thaal) and Option 2 (30 Thaal) available.'],
    ['Haidery Colony Mawaid • Ground Floor',35,8500,'Haidery Colony • Full configuration (35 Thaal capacity).'],
    ['Haidery Colony Mawaid • Ground Floor Shed',50,9500,'Haidery Colony • Full configuration (50 Thaal capacity).'],
    ['Haidery Colony Mawaid • First Floor',35,8500,'Haidery Colony • Full configuration (35 Thaal capacity).'],
    ['Hakimi Bagh Jamaat Khana',40,9000,'Hakimi Baugh • Full Mawaid (40 Thaal capacity). Partial configuration (20 Thaal) also available.'],
    ['Al Aqmar Mohallah Markaz',110,13500,'Al Aqmar Mohallah • Full Mawaid (110 Thaal capacity).'],
    ['Hakimi Vihar Markaz',60,10000,'Al Aqmar Mohallah • Full Mawaid (60 Thaal capacity).'],
    ['Saifee Mawaid (Masakin E Saifiyah)',110,13500,'Masakin E Saifiyah • Full Mawaid (110 Thaal capacity). Partial Hall 1 (55 Thaal) and Hall 2 (55 Thaal) available.'],
    ['Najmi Mawaid (Masakin E Saifiyah)',35,8500,'Masakin E Saifiyah • Full Mawaid (35 Thaal capacity).'],
    ['Husami Mawaid (Masakin E Saifiyah)',35,8500,'Masakin E Saifiyah • Full Mawaid (35 Thaal capacity).'],
    ['Jamali Mawaid (Masakin E Saifiyah)',25,7500,'Masakin E Saifiyah • Full Mawaid (25 Thaal capacity).'],
    ['Ewaan Mufaddal (Betma)',20,6500,'Betma • Full Mawaid (20 Thaal capacity).'],
    ['Ammar Nagar Mawaid',140,15500,'Ammar Nagar • Full Mawaid (140 Thaal capacity). Partial Ground Floor (80 Thaal) and First Floor (60 Thaal) available.'],
    ['Badri Mohallah Mawaid (Chawni)',50,9500,'Badri Mohallah (Chawni) • Full Mawaid (50 Thaal capacity). Partial Ground Floor (20 Thaal) and First Floor (30 Thaal) available.'],
    ['RAU Mawaid',50,9500,'RAU • Full Mawaid (50 Thaal capacity). Partial thaal-range options available.'],
    ['Jasmine Park Mawaid',65,10500,'Jasmine Park • Full Mawaid (65 Thaal capacity). Partial Ground Floor options (30 / 35 Thaal) available.'],
    ['Mufaddal Nagar Mawaid (Gandhi Nagar)',50,9500,'Mufaddal Nagar – Gandhi Nagar • Full Mawaid (50 Thaal capacity).']
  ].map((h,i)=>({
    id:'h'+(i+1),
    name:h[0],
    capacity:h[1]*8,
    description:h[3],
    enabled:true,
    image: DEFAULT_HALL_IMAGES['h'+(i+1)] || hallImages[i % hallImages.length],
    amenities:['Central Air Conditioning','Spacious Thaali Dining Hall','Crystal Chandeliers & Lighting','Integrated High-Fidelity Audio','Bridal & Family Suite','Dedicated Valet & Parking'],
    prices:{morning:h[2],afternoon:h[2]+1000,evening:h[2]+2000}
  }));
  const names=['Mustafa Saifee','Fatema Bhaiji','Hussain Nagpurwala','Zainab Kapadia','Abbas Ladha'];
  const members=names.map((n,i)=>({id:'m'+(i+1),itsNumber:'4001000'+(i+1),name:n,contactNumber:'98765000'+pad(i+11),accountStatus:i===4?'Inactive':'Active'}));
  const creds={};members.forEach(m=>creds[m.id]=hash('member123'));
  const settings={advancePct:25,holdMinutes:10,
    slots:[{id:'morning',name:'Morning',start:'08:00',end:'12:00'},{id:'afternoon',name:'Afternoon',start:'12:30',end:'16:30'},{id:'evening',name:'Evening',start:'18:00',end:'23:00'}],
    policy:'Advance is refundable only if cancelled at least 30 days before the event (demo policy).',
    instructions:'Please carry your ITS card on the event day. Slots are held for a limited time during checkout.',
    contact:'Jamaat Office · +91 90000 00000 · office@jamaat.demo',adminName:'Demo Administrator'};
  const mk=(n,mi,hall,date,slot,st,pay,guests,ev)=>{const h=halls.find(x=>x.id===hall);const total=h.prices[slot];const adv=Math.round(total*.25);
    return {id:'b'+n,bookingReference:'JKB-'+(1000+n),memberId:'m'+mi,itsNumber:members[mi-1].itsNumber,hallId:hall,bookingDate:date,slotId:slot,eventType:ev,guestCount:guests,contactNumber:members[mi-1].contactNumber,notes:'',adminNotes:'',
      totalAmount:total,advanceAmount:adv,paidAmount:pay==='Paid'?adv:0,remainingAmount:total-(pay==='Paid'?adv:0),bookingStatus:st,paymentStatus:pay,createdAt:new Date(now()-n*864e5).toISOString(),holdExpiresAt:null}};
  const bookings=[mk(1,1,'h1',plus(5),'morning','Confirmed','Paid',400,'Wedding'),mk(2,2,'h1',plus(5),'afternoon','Confirmed','Paid',350,'Wedding'),mk(3,3,'h1',plus(5),'evening','Confirmed','Paid',300,'Reception'),
    mk(4,1,'h2',plus(8),'evening','Confirmed','Paid',250,'Wedding'),mk(5,2,'h3',plus(9),'morning','Confirmed','Paid',200,'Nikah'),mk(6,3,'h4',plus(12),'afternoon','Cancelled','Paid',120,'Engagement'),mk(7,4,'h1',plus(14),'morning','Expired','Unpaid',100,'Wedding')];
  const payments=bookings.filter(b=>b.paidAmount>0).map((b,i)=>({id:'p'+i,reference:'PAY-DEMO-'+(100+i),bookingId:b.id,bookingReference:b.bookingReference,memberName:members.find(m=>m.id===b.memberId).name,itsNumber:b.itsNumber,amount:b.paidAmount,method:'UPI',status:'Paid',type:'Simulated advance',createdAt:b.createdAt}));
  return {v:1,halls,members,creds,admin:{email:'admin@ameroids.demo',hash:hash('admin123')},bookings,payments,blocks:[{id:'bl1',hallId:'h2',date:plus(3),slotId:null,reason:'Maintenance'}],audit:[],settings,session:{member:null,admin:false}};
}
let state;const subs=new Set();
function load(){
  try{
    const s=JSON.parse(localStorage.getItem(KEY));
    if(s&&s.v===1&&s.halls&&s.bookings){
      // Ensure halls have modern authentic hall images
      s.halls.forEach((h, i) => {
        if(!h.image || h.image.includes('unsplash.com')) {
          h.image = DEFAULT_HALL_IMAGES[h.id] || DEFAULT_HALL_IMAGES['h'+((i%5)+1)];
        }
      });
      return s;
    }
  }catch{}
  return seed()
}
state=load();
const commit=()=>{state={...state};try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}subs.forEach(f=>f())};
commit();
export const useDB=()=>useSyncExternalStore(f=>{subs.add(f);return()=>subs.delete(f)},()=>state);
const audit=(a,d)=>state.audit.unshift({id:uid('A'),action:a,detail:d,at:new Date().toISOString()});

export function sweep(){let ch=false;state.bookings.forEach(b=>{if(b.bookingStatus==='Pending Payment'&&b.holdExpiresAt&&b.holdExpiresAt<now()){b.bookingStatus='Expired';ch=true}});if(ch)commit()}

export function memberLogin(its,pw){const m=state.members.find(x=>x.itsNumber===its.trim());
  if(!m||state.creds[m.id]!==hash(pw))throw new Error('Invalid ITS number or password.');
  if(m.accountStatus!=='Active')throw new Error('This account is inactive. Please contact the office.');
  state.session={...state.session,member:m.id};commit()}
export function adminLogin(email,pw){if(email.trim().toLowerCase()!==state.admin.email||hash(pw)!==state.admin.hash)throw new Error('Invalid admin credentials.');state.session={...state.session,admin:true};commit()}
export const logout=k=>{state.session={...state.session,[k]:k==='admin'?false:null};commit()};

export const slotStatus=(s,hallId,date,slotId)=>{
  const h=s.halls.find(x=>x.id===hallId);if(!h||!h.enabled||date<today())return'blocked';
  if(s.blocks.some(b=>b.hallId===hallId&&b.date===date&&(!b.slotId||b.slotId===slotId)))return'blocked';
  const b=s.bookings.find(b=>b.hallId===hallId&&b.bookingDate===date&&b.slotId===slotId&&(b.bookingStatus==='Confirmed'||(b.bookingStatus==='Pending Payment'&&b.holdExpiresAt>now())));
  return b?(b.bookingStatus==='Confirmed'?'booked':'held'):'free'};
export const dayStatus=(s,hallId,date)=>{if(date<today())return'grey';const st=s.settings.slots.map(x=>slotStatus(s,hallId,date,x.id));
  const free=st.filter(x=>x==='free').length;if(st.every(x=>x==='blocked'))return'grey';if(free===st.length)return'green';return free===0?'red':'yellow'};

export function startCheckout(memberId,f){sweep();const s=state,h=s.halls.find(x=>x.id===f.hallId),m=s.members.find(x=>x.id===memberId);
  if(!h||!m)throw new Error('Invalid request.');
  if(!(f.guestCount>=1)||f.guestCount>h.capacity)throw new Error(`Guest count must be between 1 and ${h.capacity}.`);
  const mine=s.bookings.find(b=>b.memberId===memberId&&b.hallId===f.hallId&&b.bookingDate===f.date&&b.slotId===f.slotId&&b.bookingStatus==='Pending Payment'&&b.holdExpiresAt>now());
  if(mine){mine.holdExpiresAt=now()+s.settings.holdMinutes*6e4;commit();return mine}
  if(slotStatus(s,f.hallId,f.date,f.slotId)!=='free')throw new Error('Sorry, this slot is no longer available. Please choose another.');
  const total=h.prices[f.slotId],adv=Math.round(total*s.settings.advancePct/100);
  const b={id:uid('b'),bookingReference:'JKB-'+Math.floor(10000+Math.random()*89999),memberId,itsNumber:m.itsNumber,hallId:h.id,bookingDate:f.date,slotId:f.slotId,eventType:f.eventType,guestCount:+f.guestCount,contactNumber:f.contact,notes:f.notes||'',adminNotes:'',
    totalAmount:total,advanceAmount:adv,paidAmount:0,remainingAmount:total,bookingStatus:'Pending Payment',paymentStatus:'Unpaid',createdAt:new Date().toISOString(),holdExpiresAt:now()+s.settings.holdMinutes*6e4};
  s.bookings.unshift(b);m.contactNumber=f.contact||m.contactNumber;commit();return b}
const addPay=(b,amount,method,status,type,customRef)=>{const m=state.members.find(x=>x.id===b.memberId);const p={id:uid('p'),reference:customRef||(type==='Offline'?'OFF-':'PAY-DEMO-')+Math.random().toString(36).slice(2,9).toUpperCase(),bookingId:b.id,bookingReference:b.bookingReference,memberName:m.name,itsNumber:b.itsNumber,amount,method,status,type,createdAt:new Date().toISOString()};state.payments.unshift(p);return p};
const recalc=b=>{b.remainingAmount=Math.max(0,b.totalAmount-b.paidAmount);b.paymentStatus=b.paidAmount>=b.advanceAmount?'Paid':b.paidAmount>0?'Partially Paid':b.paymentStatus==='Failed'?'Failed':'Unpaid'};
export function pay(id,method,ok,customRef){sweep();const b=state.bookings.find(x=>x.id===id);if(!b)throw new Error('Booking not found.');
  if(b.paymentStatus==='Paid'&&b.bookingStatus==='Confirmed')return b;
  if(b.bookingStatus!=='Pending Payment'||b.holdExpiresAt<now())throw new Error('Your slot hold expired. Please select a slot again.');
  if(state.bookings.some(x=>x.id!==b.id&&x.bookingStatus==='Confirmed'&&x.hallId===b.hallId&&x.bookingDate===b.bookingDate&&x.slotId===b.slotId))throw new Error('This slot was just booked by someone else.');
  const payType = customRef?.startsWith('pay_') ? 'Razorpay Test' : 'Simulated advance';
  if(!ok){addPay(b,b.advanceAmount,method,'Failed',payType,customRef);b.paymentStatus='Failed';commit();throw new Error('Payment was not completed. You can retry while your hold is valid.')}
  addPay(b,b.advanceAmount,method,'Paid',payType,customRef);b.paidAmount+=b.advanceAmount;b.bookingStatus='Confirmed';b.holdExpiresAt=null;recalc(b);commit();return b}
export function cancel(id,{refund=false,by='member'}={}){const b=state.bookings.find(x=>x.id===id);if(!b||['Cancelled','Expired'].includes(b.bookingStatus))return;
  b.bookingStatus='Cancelled';b.holdExpiresAt=null;
  if(refund&&b.paidAmount>0){addPay(b,-b.paidAmount,'—','Refunded','Refund');b.paidAmount=0;b.paymentStatus='Refunded';b.remainingAmount=0}
  audit('Booking cancelled',`${b.bookingReference} by ${by}${refund?' with refund':''}`);commit()}
export function offlinePay(id,amount){const b=state.bookings.find(x=>x.id===id);amount=+amount;if(!b||!(amount>0)||b.bookingStatus==='Cancelled')throw new Error('Cannot record this payment.');
  addPay(b,amount,'Offline','Paid','Offline');b.paidAmount+=amount;recalc(b);if(b.bookingStatus==='Pending Payment'&&b.paidAmount>=b.advanceAmount){b.bookingStatus='Confirmed';b.holdExpiresAt=null}
  audit('Offline payment',`${b.bookingReference} ${fmt(amount)}`);commit()}
export const setNote=(id,t)=>{const b=state.bookings.find(x=>x.id===id);b.adminNotes=t;audit('Note updated',b.bookingReference);commit()};

export const saveHall=h=>{const i=state.halls.findIndex(x=>x.id===h.id);if(i<0)state.halls.push(h);else state.halls[i]=h;audit('Hall saved',h.name);commit()};
export const newHall=()=>({id:uid('h'),name:'New Hall',capacity:100,description:'',enabled:true,image:'',amenities:[],prices:{morning:5000,afternoon:6000,evening:7000}});
export function saveMember(m){if(state.members.some(x=>x.id!==m.id&&x.itsNumber===m.itsNumber))throw new Error('ITS number must be unique.');
  const i=state.members.findIndex(x=>x.id===m.id);if(i<0){state.members.push(m);state.creds[m.id]=hash('member123')}else state.members[i]=m;audit('Member saved',m.itsNumber);commit()}
export const addBlock=b=>{state.blocks.push({id:uid('bl'),...b});audit('Slot blocked',`${b.hallId} ${b.date}`);commit()};
export const removeBlock=id=>{state.blocks=state.blocks.filter(b=>b.id!==id);commit()};
export const saveSettings=s=>{state.settings=s;audit('Settings saved','');commit()};
export const resetDemo=()=>{state=seed();commit()};
export const toCSV=rows=>{if(!rows.length)return'';const k=Object.keys(rows[0]);return[k.join(','),...rows.map(r=>k.map(c=>`"${String(r[c]??'').replace(/"/g,'""')}"`).join(','))].join('\n')};
export const download=(name,text)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/csv'}));a.download=name;a.click()};
export const updateContact=(id,c)=>{const m=state.members.find(x=>x.id===id);if(m){m.contactNumber=c;commit()}};
