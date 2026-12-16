import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chooseBotAction, chooseColor } from '../dist/game-ai/bot.js';
import { veteranColour } from '../dist/game-ai/veteran.js';
import { applyAction } from '../dist/game-engine/engine.js';
import { createDuelSession, createTavernMatch } from '../dist/game-engine/match.js';
import { getDuelOpponent } from '../dist/duel/opponents.js';
import { DRINK_LINES } from '../dist/bar/company.js';
import { HEADS, headOf } from '../dist/bar/heads.js';
import { AUTHORED_CHARACTERS } from '../dist/duel/characters.js';

test('a Rune always names a colour its player holds, in whole hands at every kind of table',()=>{
  let runes=0;
  for(let i=0;i<150;i++){
    let g=(i%3?createTavernMatch({seed:i*91+3}):createDuelSession({seed:i*91+3,opponent:getDuelOpponent(i%2?'bramm':'aila'),luckyDraw:true})).game,steps=0;
    while(g.phase!=='finished'&&steps++<900){const action=chooseBotAction(g);
      if(action.type==='chooseColor'){const held=g.players.find(p=>p.id===action.playerId).hand.map(card=>card.color).filter(color=>color!=='wild');runes++;if(held.length)assert.ok(held.includes(action.color),`seed ${i}: named ${action.color}, holds ${held}`);}
      const next=applyAction(g,action);g=next.state||next;}
  }
  assert.ok(runes>80);
});
test('the reported hand: red on the table, one blue card left, a rival who lacks red',()=>{
  const me={id:'p1',hand:[{id:'a',type:'number',color:'blue',value:3}]},state={players:[{id:'p0',hand:[{},{}]},me],direction:1,activeColor:'red',currentPlayerIndex:1,
    log:[{type:'play',playerId:'p1',cardId:'number-red-5-a'},{type:'draw',playerId:'p0',amount:1}]};
  assert.equal(veteranColour(me.hand,state,me,{avoid:'red'}),'blue');
  assert.equal(chooseColor([{color:'red'}],'red'),'red','the only colour left, even if it is the one in play');
});
test('round portraits know where the head is in every pose the bar uses',()=>{
  for(const [id,set] of Object.entries(DRINK_LINES))if(AUTHORED_CHARACTERS[id])for(const line of [...set.yes,...set.no,set.back])assert.ok(HEADS[id][line[1]],`${id} ${line[1]}`);
  assert.deepEqual(headOf('gorvan',''),headOf('gorvan',AUTHORED_CHARACTERS.gorvan.defaultExpression));
  assert.match(readFileSync(new URL('../dist/sw.js',import.meta.url),'utf8'),/bar\/heads\.js/);
});
