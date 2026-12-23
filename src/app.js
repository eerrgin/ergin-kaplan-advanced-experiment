import {deriveKey,encryptText,decryptText,randomSalt} from "./crypto.js";
import * as db from "./storage.js";
import {tick} from "./vector-clock.js";
const $=id=>document.getElementById(id),device=crypto.randomUUID();
let key=null,salt=null,notes=[],active=null,timer=null;
const status=t=>$("status").textContent=t,uid=()=>crypto.randomUUID();
async function refresh(){const rows=await db.all();notes=await Promise.all(rows.map(async r=>({...r,title:JSON.parse(await decryptText(r.payload,key)).title||"Adsız not"})));renderList();$("noteCount").textContent=notes.length+" not"}
function renderList(){const q=$("search").value.toLocaleLowerCase("tr");$("noteList").innerHTML="";for(const n of notes.filter(x=>(x.title||"").toLocaleLowerCase("tr").includes(q))){const li=document.createElement("li");li.textContent=n.title||"Adsız not";li.className=n.id===active?"active":"";li.onclick=()=>select(n.id);$("noteList").append(li)}}
async function select(id){active=id;const n=notes.find(x=>x.id===id);if(!n)return;try{const data=JSON.parse(await decryptText(n.payload,key));$("title").value=data.title||"";$("body").value=data.body||"";renderList();count()}catch(e){status("Şifre çözme hatası");console.error(e)}}
async function save(){if(!key||!active)return;const old=notes.find(n=>n.id===active);const payload=await encryptText(JSON.stringify({title:$("title").value,body:$("body").value}),key);await db.put({id:active,payload,salt:Array.from(salt),clock:tick(old?.clock||{},device),updatedAt:Date.now()});await refresh();$("saved").textContent="Kaydedildi"}
function schedule(){ $("saved").textContent="Kaydediliyor…";clearTimeout(timer);timer=setTimeout(()=>save().catch(e=>{status("Kayıt hatası");console.error(e)}),350)}
function count(){$("wordCount").textContent=($("body").value.trim().match(/\S+/g)||[]).length+" kelime"}
async function newNote(){const id=uid();active=id;$("title").value="";$("body").value="";await save();renderList();$("title").focus()}
$("unlock").onclick=async()=>{try{const pass=$("passphrase").value;if(pass.length<12)throw new Error("En az 12 karakterli bir parola gir.");const records=await db.all();salt=records[0]?.salt?new Uint8Array(records[0].salt):randomSalt();key=await deriveKey(pass,salt);if(records.length)await decryptText(records[0].payload,key);status("Kasa açık · yalnızca bu cihaz");$("passphrase").value="";$("passphrase").disabled=true;$("unlock").disabled=true;await refresh();if(notes.length)await select(notes[0].id);else await newNote()}catch(e){status(e.message);console.error(e)}};
$("newNote").onclick=()=>key?newNote():status("Önce kasayı aç");
$("deleteNote").onclick=async()=>{if(active&&confirm("Bu not kalıcı olarak silinsin mi?")){await db.remove(active);active=null;$("title").value="";$("body").value="";await refresh();if(notes.length)select(notes[0].id)}};
$("search").oninput=renderList;$("title").oninput=schedule;$("body").oninput=()=>{count();schedule()};
window.addEventListener("online",()=>status("Çevrimiçi · senkronizasyon sunucusu bağlı değil"));window.addEventListener("offline",()=>status("Çevrimdışı · yerel kayıt etkin"));
if(!crypto.subtle||!indexedDB)status("Bu tarayıcı WebCrypto/IndexedDB desteklemiyor");else status("Yerel mod · kasa kilitli");
