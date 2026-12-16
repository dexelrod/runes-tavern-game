// The host of the evening. It looks at what just happened and at what the tavern
// remembers, and decides whether anybody has something worth saying. Most of the time
// nobody does: one greeting, at most one remark a hand, a conversation now and then,
// and a parting word on the slip. The voiced director (duel/tavern-director.js) keeps
// the ordinary talk; the two never speak over each other (app.js holds one floor).
import { bondOf, habitsOf, pairKey, blankPerson, person, rememberLine } from './memory.js';
import { GREETINGS, HOME_LINES, MOMENTS, PARTINGS, SCENES } from './lines.js';
import { NAMED_GREETINGS, NAMED_HOME, NAMED_MOMENTS, NAMED_PARTINGS, NAMED_SCENES, NAMING, fillLine, freshName, learnName, traitsOf } from './names.js';
import { REPUTATION_GREETINGS, nameInUse } from '../talk/reputation.js';

// What anybody could say, and what they can say once they know your name.
const both=(plain,named)=>Object.freeze(Object.fromEntries([...new Set([...Object.keys(plain),...Object.keys(named)])].map(id=>[id,[...(plain[id]||[]),...(named[id]||[])]])));
const SAY=Object.freeze({greet:both(both(GREETINGS,NAMED_GREETINGS),REPUTATION_GREETINGS),moment:both(MOMENTS,NAMED_MOMENTS),part:both(PARTINGS,NAMED_PARTINGS),home:both(HOME_LINES,NAMED_HOME),scenes:[...SCENES,...NAMED_SCENES]});

export const PACE=Object.freeze({greet:.85,scene:.4,scenesPerMatch:2,perHand:1,perMatch:5,quiet:7000,lineRest:6,sceneRest:10,chance:{1:.35,2:.7,3:1}});
const DAY=86400000;

// Everything a condition may ask. Built for one person (id) at one moment.
export function contextFor(memory,id,{now=Date.now(),hour=new Date(now).getHours(),colourName=key=>key,relationships=true,name='',remembers=true,...extra}={}){
  // With relationships off, people still remember what happened; nobody keeps score, carries a
  // grudge or passes on gossip. The same conditions simply find nothing to stand on.
  const stored=memory.people[id]||blankPerson(),p=relationships?stored:{...stored,streak:0},habit=habitsOf(memory),of=who=>relationships&&memory.people[who]||blankPerson();
  const mark=k=>{const found=p.marks.find(item=>item.k===k&&item.m===p.met);return found?{n:found.n}:null;};
  // `you` is your name, for people who have been told it. `fresh` is news about it that this person has not
  // answered yet. With memory off nobody is told anything, and the name is simply known.
  const fresh=remembers?freshName(p,name):null,you=fresh?'':name;
  return {p,you:fresh&&fresh!=='gone'?name:you,old:fresh==='gone'||fresh==='renamed'?p.calls:'',fresh,name:traitsOf(name),
    moved:!!p.met&&memory.arrivedAt>p.lastAt,rep:relationships?nameInUse(memory):null,copied:!!p.met&&memory.copiedAt>p.lastAt&&memory.copiedAt>memory.arrivedAt,last:p.last,bond:relationships?bondOf(p):'none',meetings:p.played+p.sat,days:p.lastAt?Math.floor((now-p.lastAt)/DAY):0,hour,of,
    habit:{...habit,favourite:habit.favourite?colourName(habit.favourite):null},mark,walkout:p.marks.some(item=>item.k==='walkout'&&item.m>p.met),
    // You bought them a drink since you last played, and not five minutes ago.
    treated:!!p.drinks?.last&&p.drinks.last.at>=p.lastAt&&now-p.drinks.last.at>6*3600000,
    // Word gets around: a Duel someone else had with you in the last few evenings.
    beatenBy:who=>who!==id&&of(who).last?.mode==='duel'&&of(who).last.theirs&&now-of(who).last.at<7*DAY,
    beat:who=>who!==id&&of(who).last?.mode==='duel'&&of(who).last.won&&now-of(who).last.at<7*DAY,
    owes:(by,on)=>{const pair=relationships&&memory.pairs[pairKey(by,on)];return !!pair&&pair.last===by&&pair.blows[by]>pair.blows[on];},
    nights:(a,b)=>relationships&&memory.pairs[pairKey(a,b)]?.nights||0,
    tavernWins:memory.tavern.won,tavernWon:memory.tavern.won>0,lastTavernWon:!!Object.values(memory.people).reduce((latest,item)=>item.last?.mode==='tavern'&&(!latest||item.last.at>latest.at)?item.last:latest,null)?.won,...extra};
}

// Outside the naming itself, somebody who has not caught up with your name does not use it.
const nowKnown=c=>c.fresh?{...c,you:''}:c;
// `memory` may be a function, so a switch thrown in the middle of a match is honoured at once.
export function createLivingDirector({memory:source,name=()=>'',remembers=()=>true,relationships=()=>true,random=Math.random,now=()=>Date.now(),clock=()=>Date.now(),colourName,initial=null}={}){
  const recall=()=>typeof source==='function'?source():source,said=new Set(initial?.said||[]);let spokenThisHand=initial?.spokenThisHand||0,spoken=initial?.spoken||0,scenes=initial?.scenes||0,greeted=!!initial?.greeted,lastAt=-Infinity;
  const rested=(id,rest)=>{const at=recall().lines[id];return !said.has(id)&&(at===undefined||recall().evenings+1-at>=rest);};
  // The most particular thing that is true wins; equals are drawn at random.
  function choose(entries,context,rest){
    const fits=[];for(const entry of entries||[]){const [id,face,en,he,when,weight=1]=entry;if(!rested(id,rest))continue;const ok=when(context);if(ok)fits.push({id,face,en,he,weight,values:{you:context.you,old:context.old,...(typeof ok==='object'?ok:{}),...(context.n?{n:context.n}:{})}});}
    if(!fits.length)return null;const top=Math.max(...fits.map(item=>item.weight)),pool=fits.filter(item=>item.weight>=top-.5);return pool[Math.floor(random()*pool.length)];
  }
  const words=(id,guest,choice)=>({id,guest,face:choice.face,captions:{en:fillLine(choice.en,choice.values,'en'),he:fillLine(choice.he,choice.values,'he')}});
  const note=id=>{said.add(id);rememberLine(recall(),id);lastAt=clock();};
  const context=(id,extra={})=>contextFor(recall(),id,{now:now(),colourName,relationships:relationships(),name:name(),remembers:remembers(),...extra});

  const known=(id,extra)=>nowKnown(context(id,extra));

  // Sitting down. Whoever has the most particular thing to say says it; newcomers get the
  // usual welcome (null: the caller plays the recorded introduction instead).
  // News about your name comes before everything else: whoever has not heard it answers to it, two people at most.
  const news=id=>{const c=context(id);return c.fresh?{id,choice:choose(NAMING[id],c,PACE.lineRest)}:null;};
  function hearName(ids){
    const heard=ids.map(news).filter(item=>item?.choice).sort((a,b)=>b.choice.weight-a.choice.weight||random()-.5).slice(0,2);if(!heard.length)return null;
    const you=name();return heard.map(({id,choice},index)=>{learnName(person(recall(),id),you);note(choice.id);return {...words(choice.id,id,choice),pause:index?700:0};});
  }
  const hasNews=ids=>!greeted&&ids.some(id=>!!news(id)?.choice);
  function greet(ids,{force=false}={}){
    if(greeted)return null;greeted=true;const named=hearName(ids);if(named)return named;if(!force&&random()>PACE.greet)return null;
    // Only people who have met you greet you as if they had.
    const options=ids.filter(id=>{const p=recall().people[id];return p&&(p.met>0||p.played>0||p.walkouts>0);}).map(id=>({id,choice:choose(SAY.greet[id],known(id),PACE.lineRest)})).filter(item=>item.choice);if(!options.length)return null;
    const top=Math.max(...options.map(item=>item.choice.weight)),best=options.filter(item=>item.choice.weight===top),pick=best[Math.floor(random()*best.length)];
    note(pick.choice.id);return [words(pick.choice.id,pick.id,pick.choice)];
  }
  // A conversation, if this company has a real reason for one tonight.
  function scene(ids,{force=null}={}){
    if(ids.length<2||scenes>=PACE.scenesPerMatch||(!force&&clock()-lastAt<PACE.quiet*2))return null;
    const fits=SAY.scenes.filter(item=>force?item.id===force:item.cast.every(id=>ids.includes(id))&&rested(item.id,PACE.sceneRest)).map(item=>{const c=known(item.cast[0]),ok=force?item.when(c)||{}:item.when(c);return ok&&(force||!item.also||item.also(c))?{item,values:{you:c.you,...(typeof ok==='object'?ok:{})}}:null;}).filter(Boolean);
    if(!fits.length||(!force&&random()>PACE.scene))return null;
    const {item,values}=fits[Math.floor(random()*fits.length)];scenes++;note(item.id);
    return item.lines.map(([guest,face,en,he,pause],index)=>({id:`${item.id}_${index}`,guest,face,pause:index?pause??600:0,captions:{en:fillLine(en,values,'en'),he:fillLine(he,values,'he')}}));
  }
  // Something just happened to you, by you or in front of them. `seats` maps a seat to a person.
  function moment(event,seats,{quietTable=true}={}){
    const actor=event.actor==='p0'?'you':seats[event.actor],victim=event.victim==='p0'?'you':seats[event.victim],here=Object.values(seats);
    if(event.end||(actor!=='you'&&victim!=='you'))return null;
    if(spokenThisHand>=PACE.perHand||spoken>=PACE.perMatch||(clock()-lastAt<PACE.quiet&&event.w<3)||!quietTable)return null;
    if(random()>(PACE.chance[event.w]??.5))return null;
    // The person it happened with speaks first; otherwise somebody who watched.
    const tries=[];if(actor==='you'&&victim&&victim!=='you')tries.push([victim,`you_${event.k}`]);if(victim==='you'&&actor)tries.push([actor,`i_${event.k}`]);
    if(actor==='you')for(const id of here.toSorted(()=>random()-.5))if(id!==victim)tries.push([id,`saw_${event.k}`]);
    for(const [id,k] of tries){const choice=choose(SAY.moment[id],known(id,{k,n:event.n}),3);if(!choice)continue;spoken++;spokenThisHand++;note(choice.id);return [words(choice.id,id,choice)];}
    return null;
  }
  // The word on the final slip.
  function parting(ids,summary,{champion=null}={}){
    const order=[...ids].sort((a,b)=>(b===champion)-(a===champion)),options=order.map(id=>{const extra={won:summary.won,theirs:champion===id,margin:summary.margin,kind:summary.kind,kinds:summary.kinds,duel:summary.mode==='duel',page:k=>summary.pages.some(page=>page.k===k&&(!page.who.length||page.who.includes(id)))};return {id,choice:choose(SAY.part[id],known(id,extra),2)};}).filter(item=>item.choice);
    if(!options.length)return null;const top=Math.max(...options.map(item=>item.choice.weight)),pick=options.find(item=>item.choice.weight===top);note(pick.choice.id);return words(pick.choice.id,pick.id,pick.choice);
  }
  return Object.freeze({greet,hasNews,scene,moment,parting,beginHand(){spokenThisHand=0;},busy(){lastAt=clock();},snapshot:()=>({said:[...said],spokenThisHand,spoken,scenes,greeted})});
}

// Who looks up when you come in: unfinished business first, then whoever has missed you.
export function homeGuest(memory,ids,{now=Date.now(),random=Math.random,relationships=true}={}){
  const weights=ids.map(id=>{const p=memory.people[id];if(!p?.met)return 1;const days=(now-p.lastAt)/DAY;return 1+(p.last?.mode==='duel'?1.5:0)+(relationships&&Math.abs(p.streak)>=2?1.5:0)+(days>=7?1:0);});
  let roll=random()*weights.reduce((a,b)=>a+b,0);for(let i=0;i<ids.length;i++){roll-=weights[i];if(roll<0)return ids[i];}return ids.at(-1);
}
export function homeLine(memory,id,language='en',{now=Date.now(),relationships=true,name=''}={}){
  if(!memory.people[id]?.met||!SAY.home[id])return null;const c=nowKnown(contextFor(memory,id,{now,relationships,name}));
  const fits=SAY.home[id].filter(([,,when])=>when(c)),top=Math.max(...fits.map(item=>item[3]));
  // The same line all day, another one tomorrow.
  const pool=fits.filter(item=>item[3]===top),pick=pool[Math.floor(now/DAY)%Math.max(1,pool.length)];const lang=language==='he'?'he':'en';return pick?fillLine(pick[lang==='he'?1:0],c,lang):null;
}

// What an opponent could fairly know about you before a card is dealt: habits anyone
// at the table has seen, as two small leanings. Nothing about this hand. Bramm never learns.
const READERS=new Set(['edrin','veyra','gorvan','bounty_hunter','ragna']);
export function readOf(memory,id){
  if(!READERS.has(id))return null;const p=memory.people[id],habit=habitsOf(memory);if(!p||p.played+p.sat<2)return null;
  const read={...(habit.favourite?{favourite:habit.favourite}:{}),...(habit.returns?{returns:true}:{}),...(habit.takes?{takes:true}:{})};return Object.keys(read).length?read:null;
}
