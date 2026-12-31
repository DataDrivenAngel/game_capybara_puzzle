"use strict";
const LEVELS = [{"n":5,"par":1,"pieces":[{"x":0,"y":1,"axis":"h","len":2}]},{"n":5,"par":2,"pieces":[{"x":0,"y":1,"axis":"h","len":2},{"x":3,"y":1,"axis":"v","len":2}]},{"n":5,"par":3,"pieces":[{"x":0,"y":1,"axis":"h","len":2},{"x":3,"y":1,"axis":"v","len":2},{"x":2,"y":3,"axis":"h","len":2}]},{"n":5,"par":4,"pieces":[{"x":0,"y":2,"axis":"h","len":2},{"x":2,"y":1,"axis":"v","len":2},{"x":4,"y":2,"axis":"v","len":2},{"x":3,"y":1,"axis":"v","len":2}]},{"n":5,"par":6,"pieces":[{"x":0,"y":2,"axis":"h","len":2},{"x":2,"y":1,"axis":"v","len":2},{"x":2,"y":3,"axis":"v","len":2},{"x":3,"y":2,"axis":"v","len":2},{"x":3,"y":0,"axis":"v","len":2},{"x":3,"y":4,"axis":"h","len":2}]},{"n":5,"par":10,"pieces":[{"x":0,"y":2,"axis":"h","len":2},{"x":2,"y":4,"axis":"h","len":2},{"x":3,"y":1,"axis":"h","len":2},{"x":2,"y":0,"axis":"v","len":2},{"x":0,"y":3,"axis":"v","len":2},{"x":4,"y":2,"axis":"v","len":2},{"x":1,"y":0,"axis":"v","len":2},{"x":2,"y":2,"axis":"v","len":2}]},{"n":5,"par":13,"pieces":[{"x":0,"y":2,"axis":"h","len":2},{"x":4,"y":2,"axis":"v","len":2},{"x":1,"y":0,"axis":"h","len":2},{"x":2,"y":4,"axis":"h","len":3},{"x":0,"y":0,"axis":"v","len":2},{"x":4,"y":0,"axis":"v","len":2},{"x":2,"y":2,"axis":"v","len":2}]},{"n":5,"par":15,"pieces":[{"x":0,"y":2,"axis":"h","len":2},{"x":2,"y":2,"axis":"v","len":2},{"x":4,"y":3,"axis":"v","len":2},{"x":3,"y":0,"axis":"v","len":2},{"x":0,"y":3,"axis":"v","len":2},{"x":0,"y":0,"axis":"h","len":3},{"x":4,"y":0,"axis":"v","len":2},{"x":0,"y":1,"axis":"h","len":3},{"x":2,"y":4,"axis":"h","len":2}]},{"n":6,"par":20,"pieces":[{"x":0,"y":3,"axis":"h","len":2},{"x":1,"y":0,"axis":"h","len":3},{"x":2,"y":2,"axis":"v","len":2},{"x":3,"y":4,"axis":"v","len":2},{"x":4,"y":2,"axis":"v","len":2},{"x":2,"y":1,"axis":"h","len":2},{"x":5,"y":1,"axis":"v","len":3},{"x":0,"y":0,"axis":"v","len":2},{"x":0,"y":4,"axis":"h","len":3},{"x":3,"y":2,"axis":"v","len":2},{"x":0,"y":5,"axis":"h","len":2}]},{"n":7,"par":18,"pieces":[{"x":0,"y":2,"axis":"h","len":2},{"x":2,"y":1,"axis":"v","len":4},{"x":5,"y":3,"axis":"v","len":4},{"x":6,"y":3,"axis":"v","len":3},{"x":3,"y":1,"axis":"h","len":3},{"x":4,"y":0,"axis":"h","len":3},{"x":4,"y":2,"axis":"v","len":2},{"x":1,"y":6,"axis":"h","len":2},{"x":3,"y":5,"axis":"h","len":2},{"x":0,"y":4,"axis":"h","len":2},{"x":3,"y":4,"axis":"h","len":2},{"x":3,"y":2,"axis":"v","len":2},{"x":1,"y":0,"axis":"v","len":2},{"x":3,"y":6,"axis":"h","len":2},{"x":0,"y":3,"axis":"h","len":2}]},{"n":7,"par":22,"pieces":[{"x":0,"y":2,"axis":"h","len":2},{"x":6,"y":1,"axis":"v","len":4},{"x":0,"y":3,"axis":"v","len":4},{"x":1,"y":0,"axis":"h","len":4},{"x":3,"y":4,"axis":"h","len":3},{"x":4,"y":6,"axis":"h","len":3},{"x":2,"y":1,"axis":"h","len":2},{"x":4,"y":1,"axis":"h","len":2},{"x":1,"y":4,"axis":"v","len":2},{"x":4,"y":5,"axis":"h","len":2},{"x":2,"y":4,"axis":"v","len":2},{"x":0,"y":0,"axis":"v","len":2},{"x":2,"y":2,"axis":"v","len":2},{"x":2,"y":6,"axis":"h","len":2},{"x":3,"y":2,"axis":"v","len":2}]},{"n":7,"par":25,"pieces":[{"x":0,"y":2,"axis":"h","len":2},{"x":3,"y":2,"axis":"v","len":4},{"x":1,"y":3,"axis":"v","len":4},{"x":0,"y":0,"axis":"h","len":3},{"x":2,"y":1,"axis":"h","len":3},{"x":5,"y":4,"axis":"v","len":3},{"x":0,"y":3,"axis":"v","len":2},{"x":3,"y":0,"axis":"h","len":2},{"x":6,"y":3,"axis":"v","len":2},{"x":6,"y":0,"axis":"v","len":2},{"x":4,"y":2,"axis":"v","len":2},{"x":6,"y":5,"axis":"v","len":2},{"x":2,"y":2,"axis":"v","len":2},{"x":2,"y":6,"axis":"h","len":2},{"x":2,"y":4,"axis":"v","len":2},{"x":4,"y":5,"axis":"v","len":2}]},{"n":7,"par":3,"pieces":[{"x":0,"y":2,"axis":"h","len":2},{"x":5,"y":1,"axis":"v","len":4}],"orange":{"x":3,"y":2},"goose":{"x":5,"y":6}},{"n":7,"par":9,"pieces":[{"x":0,"y":2,"axis":"h","len":2},{"x":5,"y":0,"axis":"v","len":4},{"x":4,"y":4,"axis":"h","len":3},{"x":0,"y":3,"axis":"v","len":3},{"x":3,"y":3,"axis":"v","len":2},{"x":1,"y":5,"axis":"h","len":2},{"x":4,"y":5,"axis":"v","len":2},{"x":3,"y":5,"axis":"v","len":2},{"x":5,"y":5,"axis":"h","len":2}],"orange":{"x":3,"y":2},"goose":{"x":5,"y":6}},{"n":7,"par":19,"pieces":[{"x":0,"y":2,"axis":"h","len":2},{"x":6,"y":2,"axis":"v","len":4},{"x":1,"y":4,"axis":"h","len":4},{"x":1,"y":6,"axis":"h","len":3},{"x":5,"y":3,"axis":"v","len":3},{"x":2,"y":1,"axis":"v","len":3},{"x":4,"y":2,"axis":"v","len":2},{"x":0,"y":5,"axis":"h","len":2},{"x":0,"y":0,"axis":"v","len":2},{"x":4,"y":5,"axis":"v","len":2},{"x":5,"y":0,"axis":"h","len":2},{"x":4,"y":1,"axis":"h","len":2},{"x":3,"y":0,"axis":"h","len":2}],"orange":{"x":3,"y":2},"goose":{"x":6,"y":6}}];
const names=["A warm welcome","A cart in the way","One thing at a time","Market morning","Busy crossroads","The village rush","Long timber","A tangled delivery","The grand crossing","The timber yard","Big delivery day","The lumber maze","a silly goose is in the way","Goose at the gate","A very tangled orchard"];
const instructions=[
 "Drag Capybara to the right, or tap Slide right to reach the hot spring.",
 "Slide the cart down to clear the path, then guide your capybara to the spring.",
 "One cart blocks the other. Move the lower cart left or right to make room.",
 "Three carts stand between you and the hot spring. Slide each out of the way.",
 "The market is getting crowded. Make room for the carts before clearing the exit.",
 "Seven carts, one path. Plan a few moves ahead.",
 "Long carts take up three tiles. Find the space to move them.",
 "Two long carts make this crossing especially tight.",
 "A larger valley, ten carts, and one peaceful hot spring. Take your time.",
 "The board is now 7 × 7. Four-tile timber carts need plenty of room to slide.",
 "Make room for the long timber carts. They can only slide along their length.",
 "A maze of long carts. Clear the way to the spring, one careful move at a time.",
 "Slide Capybara to the orange. The goose will fly away, leaving room to slide the long cart down.",
 "First clear Capybara’s path to the orange. Once the goose leaves, move the carts blocking the spring.",
 "Find a path to the orange, free the goose-blocked cart, and untangle the orchard."
];
const chapters=[{name:"Bamboo Grove",icon:"葉"},{name:"Village Market",icon:"市"},{name:"Mountain Spring",icon:"湯"},{name:"Timber Yard",icon:"木"},{name:"Orange Orchard",icon:"橙"}];
const $=id=>document.getElementById(id), board=$("board");
const CAPY_ART=$("capyArt") ? $("capyArt").src : "";
const CAPY_FALLBACK='<span class="capy-fallback" aria-hidden="true"><span class="body"></span><span class="head"><span class="ear"></span><span class="eye"></span><span class="nose"></span><span class="band"></span></span></span>';
const clone=arr=>arr.map(p=>({...p}));
const key="capybara-crossing-v1";
let saved={};
try{const s=JSON.parse(localStorage.getItem(key)||"{}");if(s&&typeof s==="object") saved=s}catch{}
let current=0, pieces=[], moves=0, history=[], selected=-1, drag=null, won=false, transitioning=false, hintId=-1, winTimer=0, toastTimer=0, walkTimer=0, walkingEl=null, hasOrange=false;
function persist(){try{localStorage.setItem(key,JSON.stringify(saved))}catch{}}
function levelCode(i){return (Math.floor(i/3)+1)+"."+(i%3+1)}
function starMarkup(count){return Array.from({length:3},(_,i)=>'<span class="'+(i<count?'on':'off')+'">★</span>').join("")}
function renderChapterList(container,fromPicker=false){
 container.replaceChildren();
 chapters.forEach((c,ci)=>{
  const section=document.createElement("div");section.className="chapter";
  const done=[0,1,2].filter(j=>saved[ci*3+j]?.stars>0).length;
  section.innerHTML='<div class="chapter-head"><div class="chapter-name"><span class="chapter-medallion">'+c.icon+'</span>'+c.name+'</div><span class="chapter-progress">'+done+'/3</span></div>';
  const levels=document.createElement("div");levels.className="levels";
  for(let j=0;j<3;j++){
   const i=ci*3+j,stars=saved[i]?.stars||0;const b=document.createElement("button");
   b.type="button";b.className="level"+(i===current?" current":"");
   b.setAttribute("aria-label","Level "+levelCode(i)+": "+names[i]+", "+stars+" of 3 stars");b.setAttribute("aria-current",String(i===current));
   b.innerHTML='<span class="level-number">'+levelCode(i)+'</span><span class="stars">'+starMarkup(stars)+'</span><small>'+LEVELS[i].n+' × '+LEVELS[i].n+'</small>';
   b.addEventListener("click",()=>{
    if(fromPicker)closeLevelPicker(false);
    load(i);$("levelTitle").focus({preventScroll:true});
    if(innerWidth<=820)$("frame").scrollIntoView({behavior:"smooth",block:"center"});
   });levels.append(b);
  }
  section.append(levels);container.append(section);
 });
}
function updateChapters(){
 renderChapterList($("chapters"));
 renderChapterList($("pickerChapters"),true);
 const stars=Object.values(saved).reduce((a,s)=>a+(Number(s?.stars)||0),0),completed=Object.values(saved).filter(s=>s?.stars>0).length+" of "+LEVELS.length+" completed";
 $("totalStars").textContent=stars;
 $("starPicker").setAttribute("aria-label","Open level selector, "+stars+" of "+LEVELS.length*3+" stars");
 $("completed").textContent=completed;$("pickerProgress").textContent=completed;
}
function openLevelPicker(){
 if(!$("levelPicker").hidden)return;
 $("levelPicker").hidden=false;$("starPicker").setAttribute("aria-expanded","true");
 document.body?.classList.add("level-picker-open");
 $("closeLevelPicker").focus();
}
function closeLevelPicker(restoreFocus=true){
 const wasOpen=!$("levelPicker").hidden;
 $("levelPicker").hidden=true;$("starPicker").setAttribute("aria-expanded","false");
 document.body?.classList.remove("level-picker-open");
 if(wasOpen&&restoreFocus)$("starPicker").focus();
}
function load(i){
  clearTimeout(winTimer);$("winModal").hidden=true;current=i;pieces=clone(LEVELS[i].pieces);moves=0;history=[];selected=0;drag=null;won=false;transitioning=false;hintId=-1;hasOrange=false;
  $("currentChapter").textContent=chapters[Math.floor(i/3)].name+" · Level "+levelCode(i);
  $("levelTitle").textContent=names[i];$("par").textContent=LEVELS[i].par;
  $("instruction").textContent=instructions[i];$("frame").classList.toggle("large-board",LEVELS[i].n===7);board.style.setProperty("--n",LEVELS[i].n);board.setAttribute("aria-label",LEVELS[i].n+" by "+LEVELS[i].n+" puzzle board");
  render();updateChapters();updateHUD();$("runtimeWarning").hidden=true;
}
function updateHUD(){
 $("moves").textContent=moves;$("undo").disabled=history.length===0||transitioning;$("hint").disabled=won||transitioning;updateSlideControls();updateOrangeStatus();
}
function metrics(){
 const n=LEVELS[current].n, row=pieces[0].y,compact=(n===7&&innerWidth<=600),top=compact?5.85:15.1,h=compact?88.43:68.55;
 board.style.setProperty("--u",(board.clientWidth/n)+"px");
 const pTop=top+row*h/n,pH=h/n;
 $("upperRail").style.top=top+"%";$("upperRail").style.height=(row*h/n)+"%";
 $("lowerRail").style.top=(pTop+pH)+"%";$("lowerRail").style.height=(h-(row+1)*h/n)+"%";
 $("portal").style.top=pTop+"%";$("portal").style.height=pH+"%";
 $("portal").classList.toggle("open",isExitClear(pieces));
}
function updateOrangeStatus(){
 const box=$("orangeStatus"),level=LEVELS[current];box.hidden=!level.orange;
 box.classList.toggle("collected",hasOrange);
 $("orangeStatusText").textContent=hasOrange?"Orange collected! The goose has flown away.":"Pick up the orange to send the goose flying.";
}
function placeObject(el,p){
 const n=LEVELS[current].n;
 el.style.left=p.x*100/n+"%";el.style.top=p.y*100/n+"%";el.style.width=100/n+"%";el.style.height=100/n+"%";
 board.append(el);
}
function renderMechanics(){
 const level=LEVELS[current];if(!level.orange||hasOrange)return;
 const fruit=document.createElement("div");fruit.className="mechanic-object orange-ground";fruit.setAttribute("aria-label","Orange collectible");fruit.innerHTML='<span class="orange-fruit"></span>';placeObject(fruit,level.orange);
 const goose=document.createElement("div");goose.className="mechanic-object goose-tile";goose.setAttribute("aria-label","Goose blocking this square");goose.innerHTML='<img class="goose-img" src="assets/goose.webp" alt="Goose"><span class="goose-fallback" aria-hidden="true">🪿</span>';placeObject(goose,level.goose);
 const image=goose.querySelector(".goose-img");if(image)image.addEventListener("error",()=>goose.classList.add("no-image"),{once:true});
}
function crossesOrange(from,to,level=LEVELS[current]){
 return !!level.orange&&level.orange.y===level.pieces[0].y&&level.orange.x>=Math.min(from,to)&&level.orange.x<=Math.max(from,to)+level.pieces[0].len-1;
}
function collectOrange(){
 if(hasOrange)return;
 hasOrange=true;
 const cap=board.querySelector('[data-id="0"]');if(cap)cap.classList.add("has-orange");
 const fruit=board.querySelector(".orange-ground");if(fruit){fruit.classList.add("collected");setTimeout(()=>fruit.remove(),300)}
 const goose=board.querySelector(".goose-tile");if(goose){goose.classList.add("flying");setTimeout(()=>goose.remove(),900)}
 $("instruction").textContent="Orange collected! The goose flew away. Now clear the path to the hot spring.";
 updateOrangeStatus();
}
function render(){
 stopWalk();
 const n=LEVELS[current].n;board.replaceChildren();
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const tile=document.createElement("div");tile.className="tile"+(y===pieces[0].y?" exit-row":"");tile.setAttribute("aria-hidden","true");board.append(tile)}
 renderMechanics();
 for(let i=0;i<pieces.length;i++){const p=pieces[i],b=document.createElement("button");b.className="piece "+(i===0?"capy":"cart")+(selected===i?" selected":"")+(hintId===i?" hint":"")+(i===0&&hasOrange?" has-orange":"");b.dataset.id=i;b.dataset.axis=p.axis;b.dataset.len=p.len;b.style.setProperty("--len",p.len);
  b.style.width=(p.axis==="h"?p.len:1)*100/n+"%";b.style.height=(p.axis==="v"?p.len:1)*100/n+"%";b.style.left=p.x*100/n+"%";b.style.top=p.y*100/n+"%";
  b.setAttribute("aria-label",(i===0?"Capybara":p.len+"-tile cart "+i)+", "+(p.axis==="h"?"horizontal":"vertical")+", column "+(p.x+1)+", row "+(p.y+1));
  b.innerHTML=(i===0?CAPY_FALLBACK+'<img class="capy-image" src="'+CAPY_ART+'" alt="" draggable="false"><span class="walk-paw rear" aria-hidden="true"></span><span class="walk-paw front" aria-hidden="true"></span><span class="orange-fruit orange-on-head" aria-hidden="true"></span><span class="capy-label">CAPYBARA</span>':'<span class="sprite"></span>')+'<span class="axis-mark">'+(p.axis==="h"?"↔":"↕")+'</span>'+(p.len>=3?'<span class="length-marker">'+p.len+'</span>':"");
  if(i===0){const img=b.querySelector(".capy-image");if(img){const ready=()=>b.classList.add("image-ready");img.addEventListener("load",ready,{once:true});if(img.complete&&img.naturalWidth>0)ready();}}
  b.addEventListener("pointerdown",e=>startDrag(e,i));b.addEventListener("click",()=>{if(!won&&!transitioning)select(i)});b.addEventListener("keydown",e=>keyMove(e,i));b.addEventListener("focus",()=>select(i));board.append(b)
 }
 metrics();updateSlideControls();
}
function cells(p){const out=[];for(let k=0;k<p.len;k++)out.push([p.x+(p.axis==="h"?k:0),p.y+(p.axis==="v"?k:0)]);return out}
function limits(arr,i,collected=hasOrange){
 const n=LEVELS[current].n,p=arr[i],occupied=new Set(),goose=LEVELS[current].goose;
 if(goose&&!collected)occupied.add(goose.x+","+goose.y);
 arr.forEach((q,j)=>{if(j!==i)cells(q).forEach(([x,y])=>occupied.add(x+","+y))});
 const pos=p.axis==="h"?p.x:p.y;let lo=pos,hi=pos;
 const ok=v=>{const q={...p,[p.axis==="h"?"x":"y"]:v};return v>=0&&v+p.len<=n&&cells(q).every(([x,y])=>!occupied.has(x+","+y))};
 while(ok(lo-1))lo--;while(ok(hi+1))hi++;
 return {lo,hi,pos}
}
function isExitClear(arr,collected=hasOrange){const level=LEVELS[current];return (!level.orange||collected)&&limits(arr,0,collected).hi===level.n-arr[0].len}
function select(i){
 if(i<0||i>=pieces.length||won||transitioning)return;
 selected=i;board.querySelectorAll(".piece").forEach(e=>e.classList.toggle("selected",Number(e.dataset.id)===i));updateSlideControls();
}
function updateSlideControls(){
 // Each accessible target represents a complete legal slide, not an incremental step.
 for(const t of Array.from(board.querySelectorAll(".bump-target")))t.remove();
 const neg=$("slideNeg"),pos=$("slidePos");
 if(selected<0||!pieces[selected]||won||transitioning){neg.disabled=true;pos.disabled=true;return}
 const i=selected,p=pieces[i],l=limits(pieces,i),n=LEVELS[current].n;
 $("selectedLabel").textContent=i===0?"Capybara selected":p.len+"-tile cart selected";
 neg.textContent=p.axis==="h"?"Slide left":"Slide up";
 pos.textContent=p.axis==="h"?"Slide right":"Slide down";
 neg.disabled=(l.lo===l.pos);pos.disabled=(l.hi===l.pos)&&!(i===0&&isExitClear(pieces));
 for(let v=l.lo;v<=l.hi;v++){
  if(v===l.pos)continue;
  const lead=v>l.pos?v+p.len-1:v;
  const x=p.axis==="h"?lead:p.x,y=p.axis==="v"?lead:p.y;
  const btn=document.createElement("button");btn.type="button";btn.className="bump-target"+(!hasOrange&&LEVELS[current].orange?.x===x&&LEVELS[current].orange?.y===y?" orange-target":"");
  btn.style.left=x*100/n+"%";btn.style.top=y*100/n+"%";btn.style.width=100/n+"%";btn.style.height=100/n+"%";
  btn.innerHTML='<span class="target-dot">'+(p.axis==="h"?(v>l.pos?"›":"‹"):(v>l.pos?"⌄":"⌃"))+'</span>';
  btn.setAttribute("aria-label","Slide "+(i===0?"Capybara":"cart")+" "+(v>l.pos?(p.axis==="h"?"right":"down"):(p.axis==="h"?"left":"up"))+" "+Math.abs(v-l.pos)+" tiles");
  btn.addEventListener("click",()=>{if(!drag&&!won&&!transitioning)commit(i,v)});board.append(btn);
 }
}
function buttonSlide(sign){
 if(drag||selected<0||won||transitioning)return;
 const l=limits(pieces,selected);commit(selected,sign<0?l.lo:l.hi);
}

function stopWalk(el=walkingEl){
 if(el)el.classList.remove("walking");
 if(el===walkingEl||!el){clearTimeout(walkTimer);walkingEl=null;walkTimer=0}
}
function startWalk(el,duration){
 if(walkingEl&&walkingEl!==el)stopWalk();
 clearTimeout(walkTimer);walkingEl=el;
 el.style.setProperty("--walk-ms",duration+"ms");
 el.classList.add("walking");
 walkTimer=setTimeout(()=>stopWalk(el),duration);
}
function startDrag(e,i){
 if(won||transitioning||drag||(e.button!==undefined&&e.button!==0))return;if(e.cancelable)e.preventDefault();select(i);
 const el=e.currentTarget,p=pieces[i],dim=p.axis==="h"?board.clientWidth:board.clientHeight,unit=dim/LEVELS[current].n;
 drag={id:i,el,pointer:e.pointerId,origin:p.axis==="h"?e.clientX:e.clientY,unit,lim:limits(pieces,i),delta:0};
 el.classList.add("dragging");
 try{if(el.setPointerCapture)el.setPointerCapture(e.pointerId)}catch{}
 document.addEventListener("pointermove",dragMove);document.addEventListener("pointerup",dragEnd);document.addEventListener("pointercancel",dragCancel);
}
function dragMove(e){
 if(!drag||e.pointerId!==drag.pointer)return;
 const d=drag,p=pieces[d.id],coord=p.axis==="h"?e.clientX:e.clientY,raw=(coord-d.origin)/d.unit;
 const prior=d.delta;
 d.delta=Math.max(d.lim.lo-d.lim.pos,Math.min(d.lim.hi-d.lim.pos,raw));
 if(d.id===0&&Math.abs(d.delta-prior)>.004)startWalk(d.el,190);
 const extra=d.id===0&&isExitClear(pieces)&&raw>d.lim.hi-d.lim.pos?Math.min(.55,raw-(d.lim.hi-d.lim.pos)):0;
 d.el.style[p.axis==="h"?"left":"top"]=(d.lim.pos+d.delta+extra)*100/LEVELS[current].n+"%";
}
function cleanupDrag(){
 if(!drag)return;const d=drag;d.el.classList.remove("dragging");if(d.id===0)stopWalk(d.el);document.removeEventListener("pointermove",dragMove);document.removeEventListener("pointerup",dragEnd);document.removeEventListener("pointercancel",dragCancel);
 try{if(d.el.hasPointerCapture&&d.el.hasPointerCapture(d.pointer))d.el.releasePointerCapture(d.pointer)}catch{}drag=null;return d
}
function dragEnd(e){if(!drag||e.pointerId!==drag.pointer)return;dragMove(e);const d=cleanupDrag();const target=d.lim.pos+Math.round(d.delta);if(target===d.lim.pos){d.el.style[pieces[d.id].axis==="h"?"left":"top"]=target*100/LEVELS[current].n+"%";select(d.id);return}commit(d.id,target)}
function dragCancel(){if(!drag)return;const d=cleanupDrag();const p=pieces[d.id];d.el.style[p.axis==="h"?"left":"top"]=d.lim.pos*100/LEVELS[current].n+"%"}
function commit(i,target){
 if(won||transitioning)return;
 const p=pieces[i],l=limits(pieces,i);target=Math.max(l.lo,Math.min(l.hi,target));
 const pickup=i===0&&!hasOrange&&crossesOrange(l.pos,target);
 const exit=i===0&&target===LEVELS[current].n-p.len&&l.hi===target&&(!LEVELS[current].orange||hasOrange||pickup);
 if(target===l.pos&&!exit){const el=board.querySelector('[data-id="'+i+'"]');if(el)el.style[p.axis==="h"?"left":"top"]=target*100/LEVELS[current].n+"%";return}
 history.push({pieces:clone(pieces),moves,hasOrange});p[p.axis==="h"?"x":"y"]=target;moves++;hintId=-1;
 $("instruction").textContent=hasOrange?"The goose has flown away. Clear the path to the spring.":instructions[current];if(pickup)collectOrange();select(i);
 const el=board.querySelector('[data-id="'+i+'"]');el.classList.remove("hint");
 if(i===0)startWalk(el,exit?710:Math.min(500,180+Math.abs(target-l.pos)*82));
 el.style[p.axis==="h"?"left":"top"]=target*100/LEVELS[current].n+"%";
 metrics();updateHUD();
 if(exit){won=true;transitioning=true;updateHUD();el.classList.add("escaping");el.style.left="104%";winTimer=setTimeout(finish,710)}
}
function keyMove(e,i){
 if(won||transitioning)return;const p=pieces[i],l=limits(pieces,i);
 const neg=p.axis==="h"?"ArrowLeft":"ArrowUp",pos=p.axis==="h"?"ArrowRight":"ArrowDown";
 if(e.key===neg||e.key===pos){e.preventDefault();select(i);commit(i,e.key===neg?(e.shiftKey?l.lo:l.pos-1):(e.shiftKey?l.hi:l.pos+1))}
}
function solveFrom(arr){
 const level=LEVELS[current],n=level.n,start=arr.map(p=>p.axis==="h"?p.x:p.y);
 const defs=arr.map(p=>({...p}));
 const occupancy=defs.map(p=>Array.from({length:n-p.len+1},(_,v)=>{
  let m=0n;for(const [x,y] of cells({...p,[p.axis==="h"?"x":"y"]:v}))m|=1n<<BigInt(y*n+x);return m
 }));
 const gooseMask=level.goose?1n<<BigInt(level.goose.y*n+level.goose.x):0n;
 const weights=defs.map((_,i)=>8**i),flag=8**defs.length;
 const startKey=start.reduce((sum,v,i)=>sum+v*weights[i],hasOrange?flag:0);
 const queue=[{s:start,got:hasOrange,key:startKey,first:null}],seen=new Set([startKey]);let qi=0;
 while(qi<queue.length&&queue.length<180000){
  const {s,got,key,first}=queue[qi++];let occupied=got?0n:gooseMask;for(let i=0;i<s.length;i++)occupied|=occupancy[i][s[i]];
  let exitMask=0n;for(let x=s[0]+defs[0].len;x<n;x++)exitMask|=1n<<BigInt(defs[0].y*n+x);
  if(!(occupied&exitMask)&&(!level.orange||got))return first||{i:0,target:n-defs[0].len};
  for(let i=0;i<defs.length;i++){
   const other=occupied^occupancy[i][s[i]];
   for(const dir of [-1,1])for(let to=s[i]+dir;to>=0&&to<occupancy[i].length&&!(occupancy[i][to]&other);to+=dir){
    const collect=i===0&&!got&&crossesOrange(s[i],to,level);
    const k=key+(to-s[i])*weights[i]+(collect?flag:0);
    if(!seen.has(k)){seen.add(k);const next=s.slice();next[i]=to;queue.push({s:next,got:got||collect,key:k,first:first||{i,target:to}})}
   }
  }
 }
 return null
}
function showHint(){
 if(won||transitioning)return;
 const h=solveFrom(pieces);if(!h){$("instruction").textContent="Try undoing a few moves or restart the level to find a new path.";return}
 hintId=h.i;select(h.i);board.querySelectorAll(".piece").forEach(e=>e.classList.toggle("hint",Number(e.dataset.id)===h.i));
 const p=pieces[h.i],l=limits(pieces,h.i),d=h.target-l.pos;
 const dir=p.axis==="h"?(d<0?"left":"right"):(d<0?"up":"down");
 if(h.i===0&&!hasOrange&&crossesOrange(l.pos,h.target))$("instruction").textContent="Hint: Slide Capybara "+dir+" to pick up the orange.";
 else if(h.i===0&&h.target===LEVELS[current].n-p.len&&isExitClear(pieces))$("instruction").textContent="Hint: Slide Capybara all the way right through the gate.";
 else $("instruction").textContent="Hint: Slide "+(h.i===0?"Capybara":"the highlighted cart")+" "+dir+" "+Math.abs(d)+" tile"+(Math.abs(d)===1?"":"s")+".";
}
function finish(){
 transitioning=false;const par=LEVELS[current].par;const two=par+Math.max(2,Math.ceil(par*.35));const stars=moves<=par?3:moves<=two?2:1;
 const old=saved[current]||{};saved[current]={stars:Math.max(stars,old.stars||0),best:Math.min(moves,old.best||Infinity)};persist();updateChapters();updateHUD();
 $("winLevel").textContent="Level "+levelCode(current)+" complete";
 $("winTitle").textContent=stars===3?"Perfect crossing!":"Time for a soak!";
 $("winStars").innerHTML=starMarkup(stars);$("winStars").setAttribute("aria-label",stars+" of 3 stars");
 $("winText").textContent=moves+" move"+(moves===1?"":"s")+" · "+(stars===3?"You found an optimal path.":stars===2?"A lovely little journey.":"Every capybara deserves a warm bath.");
 $("nextLevel").textContent=current===LEVELS.length-1?"Back to levels":"Next level →";$("winModal").hidden=false;$("nextLevel").focus();
}
function toast(s){clearTimeout(toastTimer);$("toast").textContent=s;$("toast").hidden=false;toastTimer=setTimeout(()=>$("toast").hidden=true,2600)}
$("undo").onclick=()=>{
 if(!history.length||transitioning)return;
 const prev=history.pop();pieces=prev.pieces;moves=prev.moves;hasOrange=!!prev.hasOrange;selected=0;hintId=-1;won=false;$("instruction").textContent=hasOrange?"The goose has flown away. Clear the path to the spring.":instructions[current];render();updateHUD()
};
$("slideNeg").onclick=()=>buttonSlide(-1);
$("slidePos").onclick=()=>buttonSlide(1);
$("restart").onclick=()=>load(current);
$("hint").onclick=showHint;
$("replay").onclick=()=>load(current);
$("closeModal").onclick=()=>$("winModal").hidden=true;
$("nextLevel").onclick=()=>{if(current<LEVELS.length-1)load(current+1);else{$("winModal").hidden=true;openLevelPicker();toast("All 15 puzzles are ready to replay.")}};
$("showLevels").onclick=openLevelPicker;
$("starPicker").onclick=openLevelPicker;
$("closeLevelPicker").onclick=()=>closeLevelPicker();
$("levelPicker").addEventListener("click",e=>{if(e.target===$("levelPicker"))closeLevelPicker()});
$("clearProgress").onclick=()=>{if(confirm("Clear all saved stars and best scores?")){saved={};persist();load(0);toast("Progress reset.")}};
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){if(!$("levelPicker").hidden){closeLevelPicker();e.preventDefault()}else if(!$("winModal").hidden)$("winModal").hidden=true}
 if(e.key==="Tab"&&!$("levelPicker").hidden){
  const buttons=Array.from($("levelPicker").querySelectorAll("button:not([disabled])"));
  if(buttons.length){const first=buttons[0],last=buttons[buttons.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
 }
});
try{closeLevelPicker(false);load(0)}catch(e){$("runtimeWarning").textContent="The game could not start in this preview. Download and open the HTML in a web browser.";console.error(e)}
if(typeof ResizeObserver!=="undefined")new ResizeObserver(()=>{if(pieces.length)metrics()}).observe(board);
