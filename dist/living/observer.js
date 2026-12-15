// The eye at the table. It watches one match, move by move, through what everyone can
// see (the discard pile, the table log, how many cards each player holds), and names
// the moments people would still talk about tomorrow. Pure: state in, moments out.
import { TYPES } from '../game-engine/cards.js';
import { currentPlayer } from '../game-engine/engine.js';
import { eveningStory } from '../game-engine/story.js';

export const THRESHOLDS=Object.freeze({haul:6,sweep:5,crowned:4,buried:11,marathon:18,marathonDuel:28,bolt:5,grudge:3});
const blankSeen=()=>({turns:0,time:0,colours:{red:0,blue:0,green:0,yellow:0},faced:0,answered:0,runs:0,longRuns:0,kings:0,lateKings:0,blows:0,lateBlows:0});
const handTrack=state=>({chain:null,run:null,peak:Object.fromEntries(state.players.map(p=>[p.id,p.hand.length])),escaped:false});
export const openTrack=state=>({hand:handTrack(state),blows:{},pages:[],marks:[],seen:blankSeen(),handBlows:[]});
export const nextHand=(track,state)=>({...track,hand:handTrack(state)});

const cardOf=(state,id)=>state.discardPile.find(card=>card.id===id)||null;
// One table update → {track, moments}. A moment is {k, actor, victim, n, w}: w is how
// much it matters (1 a nod, 2 worth a word, 3 the table stops).
export function observe(track,previous,next,{thinkMs=0}={}){
  const t=structuredClone(track),entries=next.log.slice(previous.log.length),moments=[],seen=t.seen,hand=t.hand;
  const before=Object.fromEntries(previous.players.map(p=>[p.id,p.hand.length])),after=Object.fromEntries(next.players.map(p=>[p.id,p.hand.length]));
  const mover=currentPlayer(previous).id,human=mover==='p0';
  if(human&&entries.some(entry=>entry.type==='play'||entry.type==='draw'||entry.type==='drawPenalty')){seen.turns++;seen.time+=Math.min(45000,Math.max(0,thinkMs));}
  if(human&&previous.activePenalty){seen.faced++;if(entries.some(entry=>entry.type==='play'))seen.answered++;}
  for(const entry of entries){
    const card=entry.type==='play'?cardOf(next,entry.cardId):null;
    if(entry.type==='play'){
      if(hand.run?.by===entry.playerId)hand.run.n++;
      if(entry.playerId==='p0'&&card){
        if(card.type===TYPES.KING){seen.kings++;if(after.p0<=3)seen.lateKings++;}
        if([TYPES.PLUS2,TYPES.STOP].includes(card.type)){seen.blows++;if(next.players.some(p=>p.id!=='p0'&&before[p.id]<=2))seen.lateBlows++;}
      }
      if(card?.type===TYPES.KING&&(previous.activePenalty?.amount||0)>=THRESHOLDS.crowned){moments.push({k:'crowned',actor:entry.playerId,victim:hand.chain?.last||null,n:previous.activePenalty.amount,w:2});hand.chain=null;}
    }
    if(entry.type==='plus2'){if(entry.amount===2||!hand.chain)hand.chain={starter:entry.playerId,last:entry.playerId};else hand.chain.last=entry.playerId;}
    if(entry.type==='takiOpened')hand.run={by:entry.playerId,n:0};
    if(entry.type==='takiClosed'){
      const run=hand.run;hand.run=null;
      if(run){if(run.by==='p0'){seen.runs++;if(run.n>=3)seen.longRuns++;}if(run.n>=THRESHOLDS.sweep)moments.push({k:'sweep',actor:run.by,victim:null,n:run.n,w:run.n>=7?3:2});}
    }
    if(entry.type==='color'&&entry.playerId==='p0')seen.colours[entry.color]++;
    if(entry.type==='drawPenalty'){
      const chain=hand.chain,by=chain?.last&&chain.last!==entry.playerId?chain.last:null,n=entry.amount,wasOne=before[entry.playerId]===1;hand.chain=null;
      if(by){const key=`${by}>${entry.playerId}`;t.blows[key]=(t.blows[key]||0)+1;t.handBlows.push({by,on:entry.playerId,n});}
      if(chain&&chain.starter===entry.playerId&&n>=4)moments.push({k:'returned',actor:by,victim:entry.playerId,n,w:n>=THRESHOLDS.haul?3:2});
      else if(n>=THRESHOLDS.haul)moments.push({k:'haul',actor:by,victim:entry.playerId,n,w:3});
      else if(wasOne)moments.push({k:'denied',actor:by,victim:entry.playerId,n,w:2});
      else if(by&&t.blows[`${by}>${entry.playerId}`]===THRESHOLDS.grudge)moments.push({k:'grudge',actor:by,victim:entry.playerId,n:THRESHOLDS.grudge,w:2});
    }
  }
  for(const p of next.players)hand.peak[p.id]=Math.max(hand.peak[p.id]||0,after[p.id]);
  if(next.phase==='playing'&&!hand.escaped&&hand.peak.p0>=THRESHOLDS.buried&&after.p0<=2&&before.p0>2){hand.escaped=true;moments.push({k:'escape',actor:'p0',victim:null,n:hand.peak.p0,w:2});}
  if(next.phase==='finished'){
    const winner=next.winnerId,rounds=next.turn/next.players.length;
    if(hand.peak[winner]>=THRESHOLDS.buried)moments.push({k:'buried',actor:winner,victim:null,n:hand.peak[winner],w:3,end:true});
    else if(rounds>=(next.players.length===2?THRESHOLDS.marathonDuel:THRESHOLDS.marathon))moments.push({k:'marathon',actor:winner,victim:null,n:Math.round(rounds),w:1,end:true});
    else if(rounds<=THRESHOLDS.bolt)moments.push({k:'bolt',actor:winner,victim:null,n:Math.max(1,Math.ceil(rounds)),w:1,end:true});
  }
  for(const moment of moments)t.pages.push({k:moment.k,actor:moment.actor,victim:moment.victim,n:moment.n,w:moment.w});
  t.pages=t.pages.slice(-24);t.handBlows=t.handBlows.slice(-60);
  return {track:t,moments};
}

// A finished match as facts for the memory. `who` maps a seat to a person id (null: a stranger).
export function summarise(session,track,{at=Date.now(),hour=new Date(at).getHours(),memory=null}={}){
  if(session?.phase!=='matchFinished')return null;
  const players=session.roster||session.game.players,who=Object.fromEntries(players.map(p=>[p.id,p.id==='p0'?'you':session.mode==='quick'?null:p.duelOpponentId||p.nameKey||null]));
  const people=Object.entries(who).filter(([id,name])=>id!=='p0'&&name).map(([,name])=>name),won=session.championId==='p0',story=eveningStory(session);
  const scores=Object.values(session.scores||{}).sort((a,b)=>b-a),margin=scores.length>1?scores[0]-scores[1]:0,hands=session.results.length,handsWon=session.results.filter(r=>r.winnerId==='p0').length;
  const kinds=[...new Set([...(story?[story.kind]:[]),...track.pages.filter(p=>p.actor==='p0'||p.victim==='p0').map(p=>p.k)])];
  const pages=[],name=id=>who[id]&&who[id]!=='you'?[who[id]]:[],add=(k,people,n,w)=>pages.push({k,who:people.filter(Boolean),n,w});
  const champion=session.mode==='quick'?null:who[session.championId]==='you'?null:who[session.championId],rival=session.mode==='duel'?people[0]:null,known=rival&&memory?.people?.[rival];
  // The match itself: at most one page, the most telling thing about it.
  if(session.mode!=='quick'){
    const sides=won?people:[champion];
    if(rival&&won&&!(known?.won))add('first_win',[rival],0,4);
    else if(rival&&won&&known?.streak<=-3)add('streak_broken',[rival],-known.streak,5);
    else if(rival&&!won&&known?.streak>=3)add('streak_ended',[rival],known.streak,4);
    else if(story?.kind==='decider')add(won?'decider_won':'decider_lost',sides,0,4);
    else if(story?.kind==='comeback'&&story.amount>=3)add(won?'comeback_won':'comeback_lost',sides,story.amount,won?5:3);
    else if(story?.kind==='sweep'&&handsWon===hands)add('clean_sweep',people,hands,5);
    else if(story?.kind==='close')add(won?'close_won':'close_lost',sides,margin,3);
    else if(session.mode==='tavern'&&won&&!(memory?.tavern?.won))add('first_title',people,0,4);
  }
  // What happened in it: your moments only, the two biggest.
  const mine=track.pages.filter(p=>p.actor==='p0'||p.victim==='p0').map(p=>({...p,k:p.actor==='p0'?`you_${p.k}`:`${p.k}_you`,others:[...name(p.actor),...name(p.victim)]})).sort((a,b)=>b.w-a.w||b.n-a.n);
  const used=new Set();for(const p of mine){if(used.size>=2||p.w<2||used.has(p.k)||(session.mode!=='quick'&&p.k==='grudge_you'))continue;used.add(p.k);add(p.k,p.others,p.n,p.w);}
  const marks=[];for(const p of track.pages){const actor=who[p.actor],victim=who[p.victim];
    if(p.victim==='p0'&&actor)marks.push({who:actor,k:`i_${p.k}`,n:p.n});
    if(p.actor==='p0'&&victim)marks.push({who:victim,k:`you_${p.k}`,n:p.n});
    if(p.actor==='p0'&&!p.victim)for(const id of people)marks.push({who:id,k:`saw_${p.k}`,n:p.n});}
  return {id:`${session.mode}:${session.seed}`,at,late:hour>=23||hour<5,mode:session.mode,won,people,champion,margin,kind:story?.kind||'',kinds,hands,handsWon,pages,marks,habits:track.seen,
    blows:track.handBlows.map(b=>({by:who[b.by],on:who[b.on]})).filter(b=>b.by&&b.on&&b.by!=='you'&&b.on!=='you'),
    bests:{haul:Math.max(0,...track.pages.filter(p=>['haul','returned'].includes(p.k)&&p.victim==='p0').map(p=>p.n)),sweep:Math.max(0,...track.pages.filter(p=>p.k==='sweep'&&p.actor==='p0').map(p=>p.n)),escape:Math.max(0,...track.pages.filter(p=>['buried','escape'].includes(p.k)&&p.actor==='p0').map(p=>p.n)),run:rival&&won?Math.max(1,(known?.streak>0?known.streak:0)+1):0}};
}
