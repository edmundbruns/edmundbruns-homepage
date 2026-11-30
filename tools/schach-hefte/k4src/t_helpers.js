<script>
let B={
 zo:{n:"Zahlen und Operationen",c:"#2b7bd8"},
 gm:{n:"Größen und Messen",c:"#e67e22"},
 rf:{n:"Raum und Form",c:"#27ae60"},
 ms:{n:"Muster und Strukturen",c:"#8e44ad"},
 dz:{n:"Daten und Zufall",c:"#d63a6a"}
};
const ST=[null,{s:'★☆☆',n:'Starter'},{s:'★★☆',n:'Könner'},{s:'★★★',n:'Profi'}];
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function uniq(n,f){const out=[],seen=new Set();let g=0;while(out.length<n&&g<1500){g++;const it=f(out.length);if(!it)continue;const k=it.q!==undefined?it.q+'|'+it.a:JSON.stringify(it);if(!seen.has(k)){seen.add(k);out.push(it)}}return out}
const opts3=(ans,all)=>shuf([ans,...shuf(all.filter(x=>x!==ans)).slice(0,2)]);
const distinct=(n,a,b)=>{let x;do{x=times(n,()=>r(a,b))}while(new Set(x).size<n);return x};
const rr=(a,b,s)=>s*r(Math.ceil(a/s),Math.floor(b/s));
const sum=a=>a.reduce((x,y)=>x+y,0);
const NB='\u202F';
const fmt=n=>{const s=String(n);return Math.abs(n)>=10000?s.replace(/\B(?=(\d{3})+(?!\d))/g,NB):s};
const euro=c=>`${Math.floor(c/100)},${String(c%100).padStart(2,'0')}${NB}€`;
const eA=c=>`${Math.floor(c/100)},${String(c%100).padStart(2,'0')}`;
const NAMEN=['Lena','Tim','Mia','Ben','Emma','Noah','Lea','Paul','Ayla','Jonas','Finn','Ella','Mats','Lina','Elif','Leon'];
const WT=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
const COL={rot:'#e74c3c',blau:'#3498db',gelb:'#f1c40f',grün:'#27ae60'};
const rd=(n,s)=>Math.round(n/s)*s;

