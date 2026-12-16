import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseBotAction } from '../dist/game-ai/bot.js';
import { ACTIONS, applyAction } from '../dist/game-engine/engine.js';
import { createDuelSession, createTavernMatch } from '../dist/game-engine/match.js';
import { getDuelOpponent } from '../dist/duel/opponents.js';
const card=(type,color,value)=>({id:`t-${color}-${type}-${value??0}`,type,color,...(value===undefined?{}:{value})});
// Seat the opponent with a Crossbow just opened in red, holding exactly these cards.
function loaded(game,hand){
  const g=structuredClone(game),index=1,me=g.players[index];me.hand=hand;g.currentPlayerIndex=index;g.activeColor='red';g.activePenalty=null;
  g.taki={open:true,color:'red',ownerId:me.id,openedTurn:g.turn,lastCardId:null,lastCardType:null};return g;
}
function firstPlayed(game,hand){const g=loaded(game,hand),action=chooseBotAction(g);assert.equal(action.type,ACTIONS.PLAY);return g.players[1].hand.find(c=>c.id===action.cardId).type;}
const duel=id=>createDuelSession({seed:5,opponent:getDuelOpponent(id)}).game,table=()=>createTavernMatch({seed:5}).game;
const one=card('number','red',1),shield=card('stop','red'),quick=card('plus','red'),dead=card('number','blue',7);

test('the reported hand: in a Duel the Shield goes down first and the 1 closes the run',()=>{
  for(const id of ['gorvan','bramm','ragna','veyra','kesh','edrin','bounty_hunter','aila'])assert.equal(firstPlayed(duel(id),[one,shield,dead]),'stop',id);
  let g=loaded(duel('gorvan'),[one,shield,dead]);for(let i=0;i<2;i++){g=applyAction(g,chooseBotAction(g));g=g.state||g;}
  assert.equal(g.players[1].hand.length,1,'no card drawn');assert.equal(g.players[g.currentPlayerIndex].id,'p0');
});
test('a Shield is still kept for last when it leads somewhere',()=>{
  for(const id of ['gorvan','bramm','ragna']){
    assert.equal(firstPlayed(duel(id),[one,shield,card('stop','blue')]),'number',`${id}: another Shield follows it`);
    assert.equal(firstPlayed(duel(id),[one,shield]),'number',`${id}: it wins the round`);
  }
  const g=table();g.players[1].nameKey='bramm';g.players[1].duelOpponentId='bramm';assert.equal(firstPlayed(g,[one,shield,dead]),'number','at a full table it skips the next player');
});
test('a Quickstep never closes a run with nothing behind it',()=>{
  for(const id of ['gorvan','bramm','aila'])for(const hand of [[one,quick,dead],[one,quick]])assert.equal(firstPlayed(duel(id),hand),'plus',id);
});
