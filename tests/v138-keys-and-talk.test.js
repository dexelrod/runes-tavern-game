import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keyHTML, keyLabel, keyNumber, keySpot, looksLikeComputer, typing } from '../dist/ui/keys.js';
import { talkHTML } from '../dist/ui/talk.js';
const read=name=>readFileSync(new URL(`../dist/${name}`,import.meta.url),'utf8');
const view=extra=>({language:'en',log:[],who:'ragna',name:'Ragna',speaker:'Ragna',face:'a',rest:'b',text:'Good.',said:'',you:'',more:false,replies:[],topics:['Where are you from?','About our last match…'],ended:false,canDrink:true,canPlay:true,...extra});

test('numbers pick, on any layout: 0 is the tenth and Shift adds ten; a shortcut is not a number',()=>{
  assert.equal(keyNumber({code:'Digit1'}),1);assert.equal(keyNumber({code:'Numpad7'}),7);assert.equal(keyNumber({code:'Digit0'}),10);assert.equal(keyNumber({code:'Digit3',shiftKey:true}),13);assert.equal(keyNumber({code:'Digit0',shiftKey:true}),20);
  for(const event of [{code:'KeyA'},{code:'Space'},{},{code:'Digit1',ctrlKey:true},{code:'Digit1',metaKey:true},{code:'Digit1',altKey:true}])assert.equal(keyNumber(event),0);
  assert.deepEqual([1,9,10,11,20,21].map(keyLabel),['1','9','0','⇧1','⇧0','']);assert.equal(keyHTML(''),'');assert.match(keyHTML('1'),/aria-hidden="true"/);
});
test('a computer shows its keys at once, a phone only after a real key; writing your name is not playing',()=>{
  assert.equal(looksLikeComputer(()=>({matches:true})),true);assert.equal(looksLikeComputer(()=>({matches:false})),false);assert.equal(looksLikeComputer(undefined),false);
  assert.equal(typing({closest:()=>({})}),true);assert.equal(typing({closest:()=>null}),false);assert.equal(typing(null),false);
  const css=read('styles.css');assert.match(css,/\n\.key\{display:none\}/);assert.match(css,/\.has-keys \.key\{display:inline-grid/);
});
test('the number stands under the part of the card you can see',()=>{
  const flat=keySpot({index:2,width:100,step:40}),last=keySpot({index:7,width:100,step:40,last:true}),roomy=keySpot({index:1,width:100,step:112});
  assert.equal(flat.x,100);assert.ok(Math.abs(flat.y)<1e-9);assert.equal(last.x,330);assert.equal(roomy.x,162);assert.ok(keySpot({index:0,width:140,step:120,tilt:-6}).y>0,'a card that leans left hangs lower on its left');
});
test('the paper keeps everything both of you said, in order, with the choices under it',()=>{
  const html=talkHTML(view({log:[{name:'Ragna',text:'Sit.'},{said:'Where are you from?'},{name:'Ragna',text:'Stennhall.'},{name:'Ragna',text:'Go north.'},{name:'Bramm',text:'Further!'}],said:'Why?',text:'Because.'}));
  const order=['Sit.','Where are you from?</p>','Stennhall.','Go north.','Further!','Why?','Because.','talk-choices'].map(text=>html.indexOf(text));assert.deepEqual(order,[...order].sort((a,b)=>a-b));assert.ok(order.every(i=>i>0));
  assert.equal((html.match(/<b>Ragna<\/b>/g)||[]).length,3,'a name is not repeated on the next line of the same breath');assert.match(html,/role="log"/);
});
test('every choice has its number, in the order you read them, and Space goes on',()=>{
  const keys=html=>[...html.matchAll(/data-key="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(keys(talkHTML(view())),['1','2','3','4','5','6']);assert.deepEqual(keys(talkHTML(view({replies:['Yes','No']}))),['1','2']);
  assert.deepEqual(keys(talkHTML(view({more:true}))),['space']);assert.deepEqual(keys(talkHTML(view({ended:true}))),['space']);
});
test('a key is always a click on something visible, and it ships with the game',()=>{
  const app=read('app.js'),body=app.slice(app.indexOf('function pressKey'),app.indexOf("document.addEventListener('keydown',pressKey)"));assert.doesNotMatch(body,/submit\(|startSession|getLegalCards/);assert.match(body,/event\.repeat/);assert.match(read('sw.js'),/\.\/ui\/keys\.js/);
});
