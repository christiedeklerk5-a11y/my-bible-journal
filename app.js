const KEY="myBibleJournal.v1";
const defaults={theme:"earth",journals:[],prayers:[],praises:[],studies:[],fastStages:[],fastNotes:[]};
let data=load();
function load(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){return {...defaults}}}
function persist(){localStorage.setItem(KEY,JSON.stringify(data));renderAll()}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showPage(id){document.querySelectorAll(".page").forEach(x=>x.classList.toggle("active",x.id===id));document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("active",x.dataset.page===id));window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
document.getElementById("passage").addEventListener("change",e=>document.getElementById("passageTitle").textContent=e.target.value);
const words={
agape:["ἀγάπη","Agape · Greek","Love, goodwill and self-giving care. Explore John 3:16 and 1 Corinthians 13."],
shalom:["שָׁלוֹם","Shalom · Hebrew","Peace, wholeness, welfare and completeness. Explore Numbers 6:26."],
chesed:["חֶסֶד","Chesed · Hebrew","Steadfast love, kindness and covenant faithfulness. Explore Psalm 136."],
ruach:["רוּחַ","Ruach · Hebrew","Wind, breath or spirit. Explore Genesis 1:2."],
logos:["λόγος","Logos · Greek","Word, message or expression. Explore John 1:1."],
pistis:["πίστις","Pistis · Greek","Faith, trust or faithfulness. Explore Hebrews 11:1."],
emet:["אֱמֶת","Emet · Hebrew","Truth, firmness and faithfulness. Explore Exodus 34:6."]
};
document.getElementById("word").addEventListener("change",e=>{let w=words[e.target.value];document.getElementById("original").textContent=w[0];document.getElementById("wordName").textContent=w[1];document.getElementById("wordMeaning").textContent=w[2]});
document.getElementById("saveStudy").onclick=()=>{let n=document.getElementById("studyNotes").value.trim();if(!n)return alert("Write a study note first.");data.studies.unshift({date:new Date().toISOString(),passage:document.getElementById("passage").value,notes:n});document.getElementById("studyNotes").value="";persist();alert("Study note saved on this device.")};
document.getElementById("journalDate").value=new Date().toISOString().slice(0,10);
document.getElementById("saveJournal").onclick=()=>{let entry={id:crypto.randomUUID(),date:document.getElementById("journalDate").value,mood:document.getElementById("journalMood").value,heart:document.getElementById("heart").value,learned:document.getElementById("learned").value,thanks:document.getElementById("thanks").value,surrender:document.getElementById("surrender").value};if(!entry.heart&&!entry.learned&&!entry.thanks&&!entry.surrender)return alert("Write something before saving.");data.journals.unshift(entry);["heart","learned","thanks","surrender"].forEach(id=>document.getElementById(id).value="");persist();alert("Your journal entry has been saved.")};
document.getElementById("addPrayer").onclick=()=>{let text=document.getElementById("request").value.trim();if(!text)return;data.prayers.unshift({id:crypto.randomUUID(),text,answered:false,date:new Date().toISOString()});document.getElementById("request").value="";persist()};
document.getElementById("addPraise").onclick=()=>{let text=document.getElementById("praise").value.trim();if(!text)return;data.praises.unshift({text,date:new Date().toISOString()});document.getElementById("praise").value="";persist()};
document.getElementById("saveFast").onclick=()=>{data.fastNotes.unshift({type:document.getElementById("fastType").value,focus:document.getElementById("fastFocus").value,reflection:document.getElementById("fastReflection").value,date:new Date().toISOString()});document.getElementById("fastFocus").value="";document.getElementById("fastReflection").value="";persist();alert("Fasting reflection saved.")};
const stages=["Understand biblical fasting","Prepare your heart","Practise a beginner-friendly fast","Develop a monthly rhythm"];
function renderAll(){
 document.body.dataset.theme=data.theme||"earth";
 document.getElementById("journalEntries").innerHTML=data.journals.map(j=>`<article class="entry"><small>${esc(j.date)} · ${esc(j.mood)}</small>${field("On my heart",j.heart)}${field("Scripture lesson",j.learned)}${field("Gratitude",j.thanks)}${field("Surrender",j.surrender)}<div class="entry-actions"><button data-delete-j="${j.id}">Delete entry</button></div></article>`).join("")||'<p class="muted">Your journal entries will appear here.</p>';
 document.getElementById("prayerEntries").innerHTML=data.prayers.map(p=>`<article class="entry"><p>${esc(p.text)}</p><small>${p.answered?"Marked as answered / praise":"Prayer request"} · ${new Date(p.date).toLocaleDateString()}</small><div class="entry-actions"><button data-answer="${p.id}">${p.answered?"Unmark":"Mark answered"}</button><button data-delete-p="${p.id}">Delete</button></div></article>`).join("")||'<p class="muted">Your prayer list is empty.</p>';
 document.getElementById("praiseEntries").innerHTML=data.praises.map(p=>`<article class="entry"><p>${esc(p.text)}</p><small>${new Date(p.date).toLocaleDateString()}</small></article>`).join("")||'<p class="muted">Your praise notes will appear here.</p>';
 document.getElementById("fastStages").innerHTML=stages.map((s,i)=>`<label class="checkrow"><input type="checkbox" data-stage="${i}" ${data.fastStages.includes(i)?"checked":""}>${s}</label>`).join("");
 document.getElementById("stats").innerHTML=`<p><b>${data.journals.length}</b> journal entries</p><p><b>${data.prayers.length}</b> prayer requests · <b>${data.prayers.filter(p=>p.answered).length}</b> marked answered</p><p><b>${data.studies.length}</b> saved Bible study notes</p><p><b>${data.fastStages.length}/4</b> fasting school stages completed</p>`;
 document.querySelectorAll("[data-delete-j]").forEach(b=>b.onclick=()=>{if(confirm("Delete this journal entry?")){data.journals=data.journals.filter(x=>x.id!==b.dataset.deleteJ);persist()}});
 document.querySelectorAll("[data-delete-p]").forEach(b=>b.onclick=()=>{data.prayers=data.prayers.filter(x=>x.id!==b.dataset.deleteP);persist()});
 document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{let p=data.prayers.find(x=>x.id===b.dataset.answer);p.answered=!p.answered;persist()});
 document.querySelectorAll("[data-stage]").forEach(b=>b.onchange=()=>{let i=Number(b.dataset.stage);data.fastStages=b.checked?[...new Set([...data.fastStages,i])]:data.fastStages.filter(x=>x!==i);persist()});
}
function field(label,value){return value?`<p><b>${label}:</b> ${esc(value)}</p>`:""}
document.querySelectorAll("[data-theme]").forEach(b=>b.onclick=()=>{data.theme=b.dataset.theme;persist()});
document.getElementById("exportData").onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});let a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="my-bible-journal-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();URL.revokeObjectURL(a.href)};
document.getElementById("importData").onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let imported=JSON.parse(await f.text());if(!confirm("Restore this backup? It will replace the journal currently on this device."))return;data={...defaults,...imported};persist();alert("Backup restored.")}catch(err){alert("That backup file could not be read.")}};
let installPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;let b=document.getElementById("installApp");b.hidden=false;b.onclick=async()=>{installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;b.hidden=true}});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
renderAll();
