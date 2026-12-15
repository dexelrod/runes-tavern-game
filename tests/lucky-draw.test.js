import test from 'node:test';
import assert from 'node:assert/strict';
import { ACTIONS, applyAction, createInitialState, currentPlayer, luckyDrawCard, restoreState, serializeState } from '../dist/game-engine/engine.js';
import { TYPES, makeCard } from '../dist/game-engine/cards.js';
import { createDuelSession, createQuickSession, createTavernMatch, finishRound, restoreSession, startNextRound } from '../dist/game-engine/match.js';
import { VOICED_GUEST_KEYS } from '../dist/game-engine/match.js';
import { chooseBotAction } from '../dist/game-ai/bot.js';
import { getDuelOpponent } from '../dist/duel/opponents.js';
import { defaults } from '../dist/platform/storage.js';

const table=(drawn,extra={})=>{const s=createInitialState({playerCount:2,seed:9,luckyDraw:true});s.players[0].hand=[makeCard(TYPES.NUMBER,'blue',9,'b9'),makeCard(TYPES.NUMBER,'blue',8,'b8')];s.discardPile=[makeCard(TYPES.NUMBER,'red',6,'top')];s.effectiveTopIndex=0;s.activeColor='red';s.currentPlayerIndex=0;s.drawPile.push(drawn);return Object.assign(s,extra);};
const draw={type:ACTIONS.DRAW,playerId:'p0'};
test('a drawn card that fits is played at once; one that does not joins the hand',()=>{
  const hit=table(makeCard(TYPES.NUMBER,'red',3,'r3')),after=applyAction(hit,draw);
  assert.equal(luckyDrawCard(hit,draw).id,'r3');assert.equal(after.discardPile.at(-1).id,'r3');assert.equal(after.players[0].hand.length,2);assert.equal(currentPlayer(after).id,'p1');
  assert.deepEqual(after.log.slice(hit.log.length).map(e=>e.type),['draw','play']);
  const miss=table(makeCard(TYPES.NUMBER,'green',3,'g3')),kept=applyAction(miss,draw);
  assert.equal(luckyDrawCard(miss,draw),null);assert.equal(kept.players[0].hand.length,3);assert.equal(kept.discardPile.at(-1).id,'top');
});
test('its effect is the card’s own: Shield, Curse, Rune and Quickstep',()=>{
  assert.equal(currentPlayer(applyAction(table(makeCard(TYPES.STOP,'red',null,'s')),draw)).id,'p0');
  assert.equal(applyAction(table(makeCard(TYPES.PLUS2,'red',null,'c')),draw).activePenalty.amount,2);
  assert.equal(applyAction(table(makeCard(TYPES.CHANGE_COLOR,undefined,null,'r')),draw).awaitingColor.playerId,'p0');
  const again=applyAction(table(makeCard(TYPES.PLUS,'red',null,'q')),draw);assert.equal(again.mustPlayAgain,true);assert.equal(currentPlayer(again).id,'p0');
});
test('a Curse’s penalty is never lucky',()=>{
  const cursed=table(makeCard(TYPES.PLUS2,'red',null,'c'),{activePenalty:{kind:'plus2',amount:2}}),after=applyAction(cursed,draw);
  assert.equal(luckyDrawCard(cursed,draw),null);assert.equal(after.players[0].hand.length,4);assert.equal(after.discardPile.at(-1).id,'top');
});
test('an empty deck with nothing to recycle plays nothing',()=>{
  const bare=table(makeCard(TYPES.NUMBER,'red',3,'r3'));bare.drawPile=[];assert.equal(luckyDrawCard(bare,draw),null);assert.equal(applyAction(bare,draw).players[0].hand.length,2);
});
test('beta: on for new players (v122), Duels only, and fixed when the Duel begins',()=>{
  assert.equal(defaults.luckyDraw,true);const opponent=getDuelOpponent('bramm');
  assert.ok(!createDuelSession({seed:1,opponent}).game.luckyDraw);assert.ok(!createTavernMatch({seed:1}).game.luckyDraw);assert.ok(!createQuickSession({seed:1}).game.luckyDraw);
  const duel=createDuelSession({seed:1,opponent,luckyDraw:true});assert.equal(restoreSession(JSON.stringify(duel)).game.luckyDraw,true);
  assert.equal(restoreState(serializeState(duel.game)).luckyDraw,true);
});
test('full lucky Duels against every voiced opponent: no stalls, no lost cards, the staged card is the played card',{timeout:240000},()=>{
  let hits=0;
  for(const id of VOICED_GUEST_KEYS){
    let match=createDuelSession({seed:77,opponent:getDuelOpponent(id),luckyDraw:true});
    while(match.phase!=='matchFinished'){
      if(match.phase==='betweenRounds')match=startNextRound(match);assert.equal(match.game.luckyDraw,true);let guard=0;
      while(match.game.phase==='playing'){
        assert.ok(guard++<900,`${id} stalls`);const game=match.game,action=chooseBotAction(game),staged=luckyDrawCard(game,action);
        match.game=applyAction(game,action);const lucky=match.game.log.slice(game.log.length).find(e=>e.lucky);
        assert.equal(lucky?.cardId,staged?.id);if(lucky)hits++;
        const ids=[...match.game.drawPile,...match.game.discardPile,...match.game.players.flatMap(p=>p.hand)].map(c=>c.id);assert.equal(new Set(ids).size,112);assert.equal(ids.length,112);
      }
      match=finishRound(match);
    }
  }
  assert.ok(hits>20);
});
