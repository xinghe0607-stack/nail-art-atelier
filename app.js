const DESIGNS=[
{id:'french',name:'經典法式閃粉',style:'清透',occasions:['日常','上班','婚禮'],image:'https://commons.wikimedia.org/wiki/Special:FilePath/French%20Manicure%20with%20Glitter%20nail%20art%20on%20ring%20finger.jpg?width=1400',alt:'法式美甲與閃粉點綴',price:1200,time:90,score:98,color:'裸粉白',desc:'乾淨裸粉底色配白色法式邊，無名指以細閃粉點綴，耐看又顯手白。',tags:['法式','裸粉','顯白']},
{id:'frenchtip',name:'俐落法式尖端',style:'優雅',occasions:['上班','婚禮','日常'],image:'https://commons.wikimedia.org/wiki/Special:FilePath/French%20tip%20nail%20art.jpg?width=1400',alt:'法式尖端美甲',price:1100,time:80,score:94,color:'奶白',desc:'線條俐落的法式尖端，適合喜歡簡潔、專業又不失精緻感的人。',tags:['法式','簡約','專業']},
{id:'gelpink',name:'粉橘漸層凝膠',style:'甜美',occasions:['日常','旅行','派對'],image:'https://commons.wikimedia.org/wiki/Special:FilePath/Gel%20Nails%20Pink%20Orange%20and%20White%20Design.jpg?width=1400',alt:'粉色橘色與白色凝膠美甲',price:1300,time:95,score:95,color:'粉橘白',desc:'粉、橘、白交織出活潑層次，拍照亮眼，春夏與旅行特別適合。',tags:['漸層','春夏','活潑']},
{id:'cateye',name:'深海藍貓眼',style:'閃耀',occasions:['派對','旅行','日常'],image:'https://commons.wikimedia.org/wiki/Special:FilePath/Blue%20cat%20eye%20nail%20art.jpg?width=1400',alt:'藍色貓眼美甲',price:1500,time:100,score:97,color:'深海藍',desc:'磁吸貓眼光帶隨角度流動，像把星河戴在指尖，低調中帶有驚喜。',tags:['貓眼','光澤','星河']},
{id:'flower',name:'手繪花卉',style:'甜美',occasions:['日常','婚禮','旅行'],image:'https://commons.wikimedia.org/wiki/Special:FilePath/Flower%20nail%20art.jpg?width=1400',alt:'手繪花卉美甲',price:1600,time:120,score:92,color:'花卉彩繪',desc:'細緻花朵手繪讓指尖充滿春日氣息，每一指都像小型藝術作品。',tags:['手繪','花卉','春日']},
{id:'glitter',name:'亮片鑽石光',style:'閃耀',occasions:['派對','婚禮'],image:'https://commons.wikimedia.org/wiki/Special:FilePath/Nail%20art%20-%20Glitter%20Diamond.jpg?width=1400',alt:'亮片鑽石光美甲',price:1400,time:90,score:93,color:'銀色亮片',desc:'滿版亮片在燈光下閃爍，適合派對、跨年與需要成為焦點的夜晚。',tags:['亮片','派對','閃耀']},
{id:'minimal',name:'極簡線條',style:'清透',occasions:['日常','上班'],image:'https://commons.wikimedia.org/wiki/Special:FilePath/Minimal%20Nail%20Art.png?width=1400',alt:'極簡線條美甲',price:1000,time:75,score:91,color:'透明線條',desc:'透明底色加細線條，保留甲面自然感，是新手與上班族的安全選擇。',tags:['極簡','透明','新手']},
{id:'crystal',name:'水晶鑽飾',style:'優雅',occasions:['婚禮','派對'],image:'https://commons.wikimedia.org/wiki/Special:FilePath/Acrylic%20nail%20art%20with%20crystal.jpg?width=1400',alt:'水晶鑽飾美甲',price:1900,time:130,score:96,color:'裸粉水晶',desc:'立體水晶與鑽飾營造珠寶感，婚禮、訂婚與重要約會都非常上鏡。',tags:['水晶','鑽飾','婚禮']},
{id:'red',name:'經典正紅',style:'優雅',occasions:['派對','日常','婚禮'],image:'https://commons.wikimedia.org/wiki/Special:FilePath/Red%20nail%20polish%20%284149676692%29.jpg?width=1400',alt:'正紅色指甲油美甲',price:1000,time:70,score:94,color:'正紅',desc:'永遠不過時的正紅，襯膚色又提升氣場，短甲也能很有力量感。',tags:['紅色','經典','氣場']},
{id:'polkadot',name:'黑白霧面圓點',style:'個性',occasions:['日常','派對','旅行'],image:'https://commons.wikimedia.org/wiki/Special:FilePath/Matte%20black%20and%20white%20polkadot%20nails%20%2816476158115%29.jpg?width=1400',alt:'黑白霧面圓點美甲',price:1250,time:90,score:89,color:'黑白',desc:'霧面質感配圓點圖案，俏皮中帶一點復古，適合喜歡與眾不同的人。',tags:['霧面','圓點','復古']},
{id:'turquoise',name:'土耳其藍霧面',style:'個性',occasions:['旅行','日常','派對'],image:'https://commons.wikimedia.org/wiki/Special:FilePath/Matte%20spotted%20turquoise%20nails%20%2815403309163%29.jpg?width=1400',alt:'土耳其藍霧面美甲',price:1200,time:85,score:90,color:'土耳其藍',desc:'鮮明藍綠色像夏日海島，霧面收尾讓亮色更耐看、更有質感。',tags:['霧面','藍綠','夏日']},
{id:'woman',name:'日常彩繪混搭',style:'甜美',occasions:['日常','旅行'],image:'https://commons.wikimedia.org/wiki/Special:FilePath/A%20woman%20with%20nail%20art.jpg?width=1400',alt:'女性手部彩繪美甲',price:1450,time:110,score:88,color:'多色混搭',desc:'不同手指以色彩與圖案呼應，自由度高，適合想展現個人風格的人。',tags:['混搭','彩繪','個人風格']}
];
const PACKAGES={daily:{name:'清透法式日常組',items:['french','minimal'],addons:[]},bridal:{name:'婚禮優雅閃耀組',items:['french','crystal'],addons:['手部深層保養']},party:{name:'派對貓眼吸睛組',items:['cateye','glitter'],addons:[]}};
const $=s=>document.querySelector(s), money=v=>`NT$${Math.round(v).toLocaleString('zh-TW')}`;
const byId=Object.fromEntries(DESIGNS.map(d=>[d.id,d]));
let state=load();
function load(){try{const s=JSON.parse(localStorage.getItem('nail-plan')||'null');if(s&&Array.isArray(s.items))return s}catch(_){}return{name:'我的美甲方案',date:'',time:'下午 14:00',note:'',items:[],addons:[]}}
function save(){localStorage.setItem('nail-plan',JSON.stringify(state))}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),2400)}
function renderDesigns(){
 const kw=$('#keyword').value.trim().toLowerCase(),style=$('#styleFilter').value,occ=$('#occasionFilter').value,sort=$('#sortSelect').value;
 let list=DESIGNS.filter(d=>{const h=[d.name,d.style,d.color,...d.occasions,...d.tags,d.desc].join(' ').toLowerCase();return(!kw||h.includes(kw))&&(style==='all'||d.style===style)&&(occ==='all'||d.occasions.includes(occ))});
 list.sort((a,b)=>sort==='price'?a.price-b.price:sort==='time'?a.time-b.time:b.score-a.score);
 $('#resultCount').textContent=`找到 ${list.length} 款設計`;$('#emptyState').hidden=list.length>0;
 $('#designGrid').innerHTML=list.map(d=>{const added=state.items.includes(d.id);return `<article class="design-card"><div class="design-photo"><img src="${d.image}" alt="${d.alt}真實照片" loading="lazy"><span class="region">${d.style} · ${d.color}</span><span class="score">人氣 ${d.score}</span></div><div class="design-body"><div class="design-meta"><span>${d.occasions.join(' · ')}</span><span>${d.time} 分鐘</span></div><h3>${d.name}</h3><p>${d.desc}</p><div class="tags">${d.tags.map(t=>`<span>#${t}</span>`).join('')}</div><div class="design-facts"><div><span>預估價格</span><strong>${money(d.price)}</strong></div><div><span>施作時間</span><strong>${d.time} 分</strong></div><div><span>適合</span><strong>${d.occasions[0]}</strong></div></div><button class="button ${added?'added':'primary'} add-design" data-id="${d.id}">${added?'✓ 已加入方案':'＋ 加入方案'}</button></div></article>`}).join('');
 document.querySelectorAll('.add-design').forEach(b=>b.onclick=()=>toggle(b.dataset.id));
}
function toggle(id){const i=state.items.indexOf(id);if(i>=0){state.items.splice(i,1);toast(`已移除${byId[id].name}`)}else{state.items.push(id);toast(`${byId[id].name}已加入方案`)}save();renderDesigns();renderPlanner()}
function addonData(){return[...document.querySelectorAll('.addon')].filter(x=>state.addons.includes(x.value)).map(x=>({name:x.value,price:+x.dataset.price,time:+x.dataset.time}))}
function totals(){const ds=state.items.map(id=>byId[id]),as=addonData();return{price:ds.reduce((s,d)=>s+d.price,0)+as.reduce((s,a)=>s+a.price,0),time:ds.reduce((s,d)=>s+d.time,0)+as.reduce((s,a)=>s+a.time,0)}}
function renderPlanner(){
 $('#planName').value=state.name;$('#bookingDate').value=state.date;$('#bookingTime').value=state.time;$('#bookingNote').value=state.note;
 document.querySelectorAll('.addon').forEach(x=>x.checked=state.addons.includes(x.value));
 $('#planTitle').textContent=state.name||'我的美甲方案';$('#planMeta').textContent=state.date?`${state.date} · ${state.time}`:'尚未選日期';$('#headerCount').textContent=state.items.length;
 const t=totals();$('#summaryCount').textContent=`${state.items.length} 款`;$('#summaryTime').textContent=`${t.time} 分鐘`;$('#summaryPrice').textContent=money(t.price);
 $('#selectedEmpty').hidden=state.items.length>0;
 $('#selectedList').innerHTML=state.items.map((id,i)=>{const d=byId[id];return `<div class="selected-item"><img src="${d.image}" alt="${d.alt}"><div><h5>${d.name}</h5><p>${d.style} · ${d.color} · ${money(d.price)} · ${d.time} 分鐘</p></div><div class="selected-tools"><button class="icon-button" data-move="-1" data-index="${i}" aria-label="上移">↑</button><button class="icon-button" data-move="1" data-index="${i}" aria-label="下移">↓</button><button class="icon-button remove" data-remove="${i}" aria-label="移除">×</button></div></div>`}).join('');
 document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{state.items.splice(+b.dataset.remove,1);save();renderDesigns();renderPlanner()});
 document.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{const i=+b.dataset.index,j=i+ +b.dataset.move;if(j<0||j>=state.items.length)return;[state.items[i],state.items[j]]=[state.items[j],state.items[i]];save();renderPlanner()});
 const adv=$('#advice');
 if(state.items.length){adv.hidden=false;adv.innerHTML=`<strong>皮皮的預約提醒：</strong>目前方案約 ${t.time} 分鐘、${money(t.price)}。${t.time>180?'時間較長，建議預留完整半天，並先確認店家是否能連續施作。':'時間安排大致舒適。'}若甲面有傷口、發炎或嚴重斷裂，請先諮詢美甲師或皮膚科。`}else adv.hidden=true;
}
function planText(){const t=totals(),lines=[`您好，我想預約美甲：${state.name}`,`希望時間：${state.date||'日期待確認'} ${state.time}`,'','款式：'];state.items.forEach((id,i)=>{const d=byId[id];lines.push(`${i+1}. ${d.name}（${d.style}／${d.color}，預估 ${money(d.price)}、${d.time} 分鐘）`)});const as=addonData();if(as.length){lines.push('','加購服務：');as.forEach(a=>lines.push(`- ${a.name}（+${money(a.price)}、${a.time} 分鐘）`))}if(state.note)lines.push('',`備註：${state.note}`);lines.push('',`預估總價：${money(t.price)}；預估時間：${t.time} 分鐘`,'請協助確認可預約時間與實際報價，謝謝。');return lines.join('\n')}
['keyword','styleFilter','occasionFilter','sortSelect'].forEach(id=>$('#'+id).addEventListener('input',renderDesigns));
$('#resetFilters').onclick=()=>{$('#keyword').value='';$('#styleFilter').value='all';$('#occasionFilter').value='all';renderDesigns()};
$('#heroSearch').onsubmit=e=>{e.preventDefault();$('#keyword').value=$('#heroKeyword').value;renderDesigns();$('#designs').scrollIntoView({behavior:'smooth'})};
document.querySelectorAll('.package-load').forEach(b=>b.onclick=()=>{const p=PACKAGES[b.dataset.package];state.name=p.name;state.items=[...p.items];state.addons=[...p.addons];save();renderDesigns();renderPlanner();$('#planner').scrollIntoView({behavior:'smooth'});toast(`已套用「${p.name}」`)});
$('#planName').oninput=e=>{state.name=e.target.value;save();$('#planTitle').textContent=state.name||'我的美甲方案'};
$('#bookingDate').onchange=e=>{state.date=e.target.value;save();renderPlanner()};
$('#bookingTime').onchange=e=>{state.time=e.target.value;save();renderPlanner()};
$('#bookingNote').oninput=e=>{state.note=e.target.value;save()};
document.querySelectorAll('.addon').forEach(x=>x.onchange=()=>{state.addons=[...document.querySelectorAll('.addon:checked')].map(y=>y.value);save();renderPlanner()});
$('#clearPlan').onclick=()=>{state.items=[];state.addons=[];save();renderDesigns();renderPlanner();toast('方案已清空')};
$('#copyPlan').onclick=async()=>{if(!state.items.length){toast('先加入至少一款設計');return}try{await navigator.clipboard.writeText(planText());$('#message').textContent='預約訊息已複製，可以傳給美甲師確認。';toast('複製成功')}catch(_){$('#message').textContent='瀏覽器不允許自動複製，請使用列印功能保存。'}};
$('#printPlan').onclick=()=>window.print();$('#year').textContent=new Date().getFullYear();
renderDesigns();renderPlanner();
