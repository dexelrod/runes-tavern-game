// The evening's story: what actually happened over a finished match, read from
// its results only. Pure and language-free except for the one closing line, so
// the final slip, the shared picture and the tests all tell the same story.
const scoresAfter=(match,count)=>{
  const scores=Object.fromEntries(match.roster.map(player=>[player.id,0]));
  for(const result of match.results.slice(0,count))scores[result.winnerId]+=result.points;
  return scores;
};
const best=(scores,except=null)=>Math.max(...Object.entries(scores).filter(([id])=>id!==except).map(([,score])=>score));

// Who leads before a hand: {playerId, margin}, or {tied:true}.
export function tableLead(match){
  const ranked=Object.entries(match.scores||{}).sort((a,b)=>b[1]-a[1]);
  if(ranked.length<2||ranked[0][1]===ranked[1][1])return {tied:true,playerId:null,margin:0};
  return {tied:false,playerId:ranked[0][0],margin:ranked[0][1]-ranked[1][1]};
}

export function eveningStory(match){
  if(match?.phase!=='matchFinished'||match.mode==='quick'||!match.results?.length)return null;
  const id=match.championId,results=match.results,total=match.scores[id]||0;
  const rounds=results.map(({round,winnerId,points,suddenDeath})=>({round,winnerId,points,suddenDeath:!!suddenDeath}));
  const won=results.filter(result=>result.winnerId===id),margin=total-best(match.scores,id);
  const base={rounds,championId:id,total,margin,roundsWon:won.length};
  if(results.at(-1).suddenDeath)return {...base,kind:'decider'};
  // How far behind the champion stood going into the last hand.
  const before=scoresAfter(match,results.length-1),behind=best(before,id)-before[id];
  if(behind>0)return {...base,kind:'comeback',amount:behind};
  const big=won.reduce((top,result)=>result.points>top.points?result:top,won[0]);
  const ledThroughout=results.every((_,index)=>{const scores=scoresAfter(match,index+1);return scores[id]>best(scores,id);});
  if(won.length>=4)return {...base,kind:'sweep',amount:won.length,of:results.length};
  if(margin<=3)return {...base,kind:'close',amount:margin};
  if(won.length>1&&big.points>=total*.6)return {...base,kind:'bigHand',amount:big.points,round:big.round};
  if(ledThroughout)return {...base,kind:'led'};
  return {...base,kind:'margin',amount:margin};
}

// Subjectless lines: true for any champion, in either language and any gender.
export function storyLine(story,language='en'){
  if(!story)return'';
  const n=story.amount,coinsEn=n===1?'one coin':`${n} coins`,coinsHe=n===1?'מטבע אחד':`${n} מטבעות`;
  return (language==='he'?{
    decider:'שוויון אחרי חמישה סיבובים. יד אחת הכריעה.',
    comeback:n===1?'פיגור של מטבע אחד לפני היד האחרונה.':`פיגור של ${coinsHe} לפני היד האחרונה.`,
    sweep:`${n} מתוך ${story.of} סיבובים. ערב חד־צדדי.`,
    close:n===1?'מטבע אחד הכריע את הערב.':`${coinsHe} הכריעו את הערב.`,
    bigHand:`סיבוב ${story.round} הכריע: ${coinsHe} ביד אחת.`,
    led:'הובלה מהיד הראשונה ועד האחרונה.',
    margin:`ניצחון בהפרש של ${coinsHe}.`
  }:{
    decider:'Level after five rounds. One hand decided it.',
    comeback:`Trailed by ${coinsEn} going into the last hand.`,
    sweep:`${n} rounds out of ${story.of}. Never in doubt.`,
    close:`Only ${coinsEn} in it.`,
    bigHand:`Round ${story.round} did it: ${coinsEn} in one hand.`,
    led:'In front from the first hand to the last.',
    margin:`Won by ${coinsEn}.`
  })[story.kind]||'';
}
