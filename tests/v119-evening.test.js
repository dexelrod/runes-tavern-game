import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ACTIONS, applyAction, createInitialState, currentPlayer } from '../dist/game-engine/engine.js';
import { TYPES, makeCard } from '../dist/game-engine/cards.js';
import { createDuelSession, createTavernMatch, finishRound, startNextRound } from '../dist/game-engine/match.js';
import { chooseBotAction } from '../dist/game-ai/bot.js';
import { eveningStory, storyLine, tableLead } from '../dist/game-engine/story.js';
import { LESSON_IDS, nextLesson } from '../dist/ui/lessons.js';
import { defaults } from '../dist/platform/storage.js';

const evening=(rounds,{suddenDeath=false}={})=>{
  const roster=['p0','p1','p2','p3'].map(id=>({id,name:id})),scores={p0:0,p1:0,p2:0,p3:0};
  const results=rounds.map(([winnerId,points],i)=>{scores[winnerId]+=points;return {round:Math.min(5,i+1),winnerId,points,suddenDeath:suddenDeath&&i===rounds.length-1};});
  const championId=suddenDeath?results.at(-1).winnerId:Object.entries(scores).sort((a,b)=>b[1]-a[1])[0][0];
  return {mode:'tavern',phase:'matchFinished',roster,scores,results,championId};
};
test('the story names what really decided the evening',()=>{
  const kind=(rounds,options)=>eveningStory(evening(rounds,options)).kind;
  assert.equal(kind([['p0',5],['p1',5],['p2',3],['p1',4],['p0',4],['p0',9]],{suddenDeath:true}),'decider');
  const comeback=eveningStory(evening([['p1',10],['p2',3],['p1',5],['p0',6],['p0',20]]));
  assert.equal(comeback.kind,'comeback');assert.equal(comeback.amount,9);
  assert.equal(kind([['p0',5],['p0',5],['p0',5],['p1',5],['p0',5]]),'sweep');
  assert.equal(kind([['p0',10],['p1',9],['p2',3],['p3',2],['p0',1]]),'close');
  const big=eveningStory(evening([['p1',6],['p0',25],['p2',3],['p3',2],['p0',5]]));
  assert.equal(big.kind,'bigHand');assert.equal(big.round,2);
  assert.equal(kind([['p0',10],['p1',4],['p0',9],['p3',2],['p2',5]]),'led');
  assert.equal(eveningStory({...evening([['p0',5]]),phase:'round'}),null);
});
test('a played-out match always has a truthful story in both languages',()=>{
  for(let seed=1;seed<=12;seed++){
    let match=seed%2?createTavernMatch({seed}):createDuelSession({seed,opponent:{id:'bramm',name:'בראם',archetype:'mercenary'}});
    while(match.phase!=='matchFinished'){if(match.phase==='betweenRounds')match=startNextRound(match);while(match.game.phase==='playing')match.game=applyAction(match.game,chooseBotAction(match.game));match=finishRound(match);}
    const story=eveningStory(match);
    assert.equal(story.rounds.length,match.results.length);assert.equal(story.championId,match.championId);
    const en=storyLine(story,'en'),he=storyLine(story,'he');
    assert.ok(en&&!/[א-ת]|undefined|NaN/.test(en),en);assert.ok(he&&/[א-ת]/.test(he)&&!/undefined|NaN/.test(he),he);
  }
});
test('the lead called before the last round matches the scores',()=>{
  assert.deepEqual(tableLead({scores:{p0:4,p1:9,p2:0}}),{tied:false,playerId:'p1',margin:5});
  assert.equal(tableLead({scores:{p0:9,p1:9}}).tied,true);
});

const table=(hand,{top=makeCard(TYPES.NUMBER,'red',6,'top'),players=3,...extra}={})=>{const state=createInitialState({playerCount:players,seed:5});state.players[0].hand=hand;state.discardPile=[top];state.effectiveTopIndex=0;state.activeColor=top.color;state.currentPlayerIndex=0;return Object.assign(state,extra);};
test('lessons teach what is being asked of the player first, once, and only on their turn',()=>{
  const shield=makeCard(TYPES.STOP,'red',null,'s'),seven=makeCard(TYPES.NUMBER,'blue',7,'b7');
  assert.equal(nextLesson(table([shield,seven])).id,'match');
  assert.equal(nextLesson(table([shield,seven]),{taught:['match']}).id,'card-stop');
  assert.equal(nextLesson(table([shield,seven]),{taught:['match','card-stop']}),null);
  assert.equal(nextLesson(table([seven])).id,'draw');
  const cursed=nextLesson(table([shield],{activePenalty:{kind:'plus2',amount:4}}),{taught:['match']});
  assert.equal(cursed.id,'curse');assert.match(cursed.text,/draw 4/);
  assert.equal(nextLesson(table([shield],{currentPlayerIndex:1})),null);
  assert.match(nextLesson(table([shield,seven],{players:2}),{taught:['match']}).text,/you play again/);
});
test('the Crossbow and King lessons follow the real engine states',()=>{
  const bow=makeCard(TYPES.TAKI,'red',null,'t'),three=makeCard(TYPES.NUMBER,'red',3,'r3'),king=makeCard(TYPES.KING,undefined,null,'k'),blue=makeCard(TYPES.NUMBER,'blue',7,'b7');
  assert.equal(nextLesson(applyAction(table([bow,three,blue]),{type:ACTIONS.PLAY,playerId:'p0',cardId:'t'})).id,'loaded');
  assert.equal(nextLesson(applyAction(table([king,three,blue]),{type:ACTIONS.PLAY,playerId:'p0',cardId:'k'})).id,'pardon');
});
test('every lesson has plain text in both languages, and a full game never breaks them',()=>{
  const seen=new Set();
  for(let seed=1;seed<=60;seed++){
    let state=createInitialState({playerCount:seed%3?4:2,seed}),guard=0;const taught=[];
    while(state.phase==='playing'&&guard++<600){
      if(currentPlayer(state).id==='p0')for(const language of ['en','he']){const lesson=nextLesson(state,{taught,language});if(lesson){assert.ok(LESSON_IDS.includes(lesson.id));assert.ok(lesson.text.length>15&&lesson.text.length<135,lesson.text);assert.ok(!/undefined|null/.test(lesson.text));if(language==='en')assert.ok(!/[א-ת]/.test(lesson.text));else{seen.add(lesson.id);taught.push(lesson.id);}}}
      state=applyAction(state,chooseBotAction(state));
    }
  }
  assert.equal(seen.size,LESSON_IDS.length,`never taught: ${LESSON_IDS.filter(id=>!seen.has(id))}`);
});
test('new players get lessons; existing tables stay quiet; links point at the live game',()=>{
  assert.equal(defaults.tableLessons,true);
  const read=path=>readFileSync(new URL(`../dist/${path}`,import.meta.url),'utf8');
  assert.match(read('platform/storage.js'),/stored\.tableLessons===undefined\)loaded\.tableLessons=false/);
  assert.doesNotMatch(read('index.html'),/chatgpt\.site/);
});
