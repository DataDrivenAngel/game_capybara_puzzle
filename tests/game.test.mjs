import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
class Element {
 constructor(){this.children=[];this.style={setProperty(k,v){this[k]=v}};this.dataset={};this.attributes={};this.listeners={};this.clientWidth=500;this.clientHeight=500;this.hidden=false;this.className="";this.classList={toggle:(name,flag)=>{let l=this.className.split(" ").filter(Boolean);let on=flag??!l.includes(name);this.className=l.filter(x=>x!==name).concat(on?[name]:[]).join(" ")},add:name=>this.classList.toggle(name,true),remove:name=>this.classList.toggle(name,false)}}
 append(e){this.children.push(e);e.parent=this}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(e=>e!==this)}
 replaceChildren(){this.children=[]}
 setAttribute(k,v){this.attributes[k]=v}
 addEventListener(k,v){this.listeners[k]=v}
 removeEventListener(k){delete this.listeners[k]}
 querySelectorAll(s){return this.children.filter(e=>e.className.split(" ").includes(s.slice(1)))}
 querySelector(s){if(s.startsWith("."))return this.children.find(e=>e.className.split(" ").includes(s.slice(1)))||null;return this.children.find(e=>String(e.dataset.id)===s.match(/data-id="(\d+)"/)?.[1])}
 focus(){}
 setPointerCapture(id){this.capture=id}
 hasPointerCapture(id){return this.capture===id}
 releasePointerCapture(){this.capture=null}
 scrollIntoView(){}
}
let timers=new Map(),tid=0;const els=new Map(),storage=new Map();
const ctx=vm.createContext({document:{getElementById(id){if(!els.has(id))els.set(id,new Element());return els.get(id)},createElement(){return new Element()},addEventListener(){},removeEventListener(){}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},ResizeObserver:class{observe(){}},setTimeout(fn){timers.set(++tid,fn);return tid},clearTimeout(id){timers.delete(id)},innerWidth:1000,confirm:()=>true,console});
const js=fs.readFileSync(new URL('../game.js',import.meta.url),'utf8');
vm.runInContext(js,ctx);
const run=s=>vm.runInContext(s,ctx);
const flush=()=>{for(const [id,fn] of [...timers]){timers.delete(id);fn()}};
function pointer(i,dx,dy){
 run(`startDrag({button:0,preventDefault(){},currentTarget:board.querySelector('[data-id="${i}"]'),pointerId:1,clientX:0,clientY:0},${i});dragMove({pointerId:1,clientX:${dx},clientY:${dy}});dragEnd({pointerId:1,clientX:${dx},clientY:${dy}})`)
}
pointer(0,310,0);assert.equal(run('moves'),1);assert.equal(run('won'),true);flush();
assert.equal(run('saved[0].stars'),3);
run('load(1)');pointer(0,360,0);assert.equal(run('pieces[0].x'),1);assert.equal(run('won'),false);
run('$("undo").onclick()');assert.equal(run('moves'),0);assert.equal(run('pieces[0].x'),0);
pointer(1,0,110);assert.equal(run('pieces[1].y'),2);
pointer(0,310,0);flush();assert.equal(run('saved[1].stars'),3);
console.log('Pointer event logic, collision clamp, vertical drag, undo, win stars: PASS');
for(let i=0;i<15;i++){
 run('load('+i+')');const par=run('LEVELS[current].par');
 const result=run('(()=>{let steps=0;while(!won&&steps<90){const h=solveFrom(pieces);if(!h)return -1;commit(h.i,h.target);steps++}return steps})()');
 assert.equal(result,par);assert.equal(run('won'),true);flush();assert.equal(run('saved[current].stars'),3);
 console.log('Level',i+1,'min moves',result,'PASS')
}
assert.equal(run('$("totalStars").textContent'),45);
assert.equal(JSON.parse(storage.get('capybara-crossing-v1'))[8].best,20);
run('load(7);showHint()');assert.ok(run('hintId>=0'));console.log('Hint and persisted stars: PASS');

run('load(0)');assert.equal(run('board.querySelectorAll(".bump-target").length'),3);
run('board.querySelectorAll(".bump-target")[2].listeners.click()');assert.equal(run('won'),true);flush();assert.equal(run('moves'),1);
run('load(0)');assert.equal(run('$("slidePos").disabled'),false);run('$("slidePos").onclick()');assert.equal(run('won'),true);flush();assert.equal(run('moves'),1);
console.log('Tap target, slide button, and runtime enabled: PASS');
assert.equal(run('$("runtimeWarning").hidden'),true);
run('load(1)');run('startDrag({button:0,preventDefault(){},currentTarget:board.querySelector(\'[data-id="0"]\'),pointerId:1,clientX:0,clientY:0},0);dragMove({pointerId:1,clientX:100,clientY:0})')
assert.ok(run('board.querySelector(\'[data-id="0"]\').className.includes("walking")'))
run('dragEnd({pointerId:1,clientX:100,clientY:0})')
assert.ok(run('board.querySelector(\'[data-id="0"]\').className.includes("walking")'))
flush()
assert.equal(run('board.querySelector(\'[data-id="0"]\').className.includes("walking")'),false)
run('load(0);$("slidePos").onclick()')
assert.ok(run('board.querySelector(\'[data-id="0"]\').className.includes("walking")'))
flush()
assert.equal(run('board.querySelector(\'[data-id="0"]\').className.includes("walking")'),false)
console.log("Walking starts on drag, slide and exit, then stops: PASS")

run('load(12)');assert.equal(run('hasOrange'),false);
assert.equal(run('limits(pieces,1).hi'),2,'goose stops the key four-tile cart below exit');
assert.equal(run('board.querySelectorAll(".goose-tile").length'),1);
run('commit(0,2)');assert.equal(run('hasOrange'),true);
assert.equal(run('limits(pieces,1).hi'),3,'goose cleared, cart can move down');
assert.ok(run('board.querySelector(".goose-tile").className.includes("flying")'));
assert.ok(run(`board.querySelector('[data-id="0"]').className.includes("has-orange")`));
run('$("undo").onclick()');assert.equal(run('hasOrange'),false);
assert.equal(run('limits(pieces,1).hi'),2);
assert.equal(run('board.querySelectorAll(".goose-tile").length'),1);
run('commit(0,2);commit(1,3);commit(0,5)');assert.equal(run('won'),true);assert.equal(run('moves'),3);flush();
run('load(12)');assert.equal(run('hasOrange'),false);assert.equal(run('board.querySelectorAll(".goose-tile").length'),1);
console.log("Orange pickup, head marker, goose blocking and flying, undo, restart, three-move tutorial: PASS")

run('load(0);$("starPicker").onclick()');
assert.equal(run('$("levelPicker").hidden'),false);
assert.equal(run('$("starPicker").attributes["aria-expanded"]'),"true");
assert.equal(run('$("pickerChapters").children.length'),5);
run('$("pickerChapters").children[4].children[0].children[0].listeners.click()');
assert.equal(run('current'),12);
assert.equal(run('$("levelTitle").textContent'),"a silly goose is in the way");
assert.equal(run('$("levelPicker").hidden'),true);
assert.equal(run('$("starPicker").attributes["aria-expanded"]'),"false");
run('$("starPicker").onclick();$("closeLevelPicker").onclick()');
assert.equal(run('$("levelPicker").hidden'),true);
assert.equal(run('$("totalStars").textContent'),45);
console.log("Star counter opens all 15 levels, level 5.1 renamed, picker selection and close: PASS");

const css=fs.readFileSync(new URL('../style.css',import.meta.url),'utf8');
assert.match(css,/\.controls\{position:fixed;bottom:0[^}]*safe-area-inset-bottom/);
assert.match(css,/\.app\{padding-bottom:calc\(90px \+ env\(safe-area-inset-bottom/);
console.log("Mobile fixed action bar and safe-area spacing: CSS checks PASS");
