// The conversations, read from dist/talk/scripts/. They are written as scripts, so that a
// line can be changed by someone who has never opened this file:
//
//   @topic bramm_chair story slot=x     a new entry: its kind, its own id, its tags
//   ? heard:bramm_about !won            when it may come up (every condition must hold)
//   > What is it with that chair? ¦ …   what the player says to raise it (English ¦ Hebrew)
//   15_defensive_excuse: It wobbles. ¦ …   the answer, one screen per line, with a face
//   - Let me fix it. ¦ … =chair:offer   something the player may reply; =key:value is remembered
//     17_one_card_sober_shock: No! ¦ …  … and what that gets
//   ragna/round_win: Ha! ¦ …            somebody else at the bar puts a word in (give the entry a here:ragna)
//   ~                                   from here on, whatever was replied
//   * He mends it every spring. ¦ …     what the book keeps of it
//
// Tags on a hello: w=4 how much it matters, rest=8 sittings before it is used again, `once` for something said one
// time only, `word` for something you said that has got round (once, and only where people gossip).
// Words in [square brackets] are left out for a player with no name: “Thank you[, {you}].”
//
// Kinds: hello, topic, match, quiet, bye, rep (a name the tavern has for you), slip (after a match),
// event (rumours.js). Conditions are listed in engine.js.
import bramm from './scripts/bramm.js';
import edrin from './scripts/edrin.js';
import ragna from './scripts/ragna.js';
import kesh from './scripts/kesh.js';
import veyra from './scripts/veyra.js';
import gorvan from './scripts/gorvan.js';
import bounty_hunter from './scripts/bounty_hunter.js';
import hedda from './scripts/hedda.js';
import rumours from './scripts/rumours.js';

const pair=text=>{const at=text.indexOf('¦');if(at<0)throw new Error(`No translation: ${text}`);return Object.freeze({en:text.slice(0,at).trim(),he:text.slice(at+1).trim()});};
export function parseScript(source,who){
  const entries=[];let entry=null,reply=null,into=null;
  for(const raw of source.split('\n')){
    const line=raw.trim();if(!line)continue;
    if(line[0]==='@'){
      const [kind,name,...rest]=line.slice(1).split(/\s+/),tags=Object.fromEntries(rest.map(tag=>tag.includes('=')?tag.split('='):[tag,true]));
      entry={who,kind,id:kind==='rep'?`${who}_rep_${name}`:kind==='event'?`event_${name}`:name,name,tags,when:[],ask:null,beats:[],replies:[],tail:[],note:null,cast:kind==='event'?rest.slice(1):null,takes:{}};
      entries.push(entry);reply=null;into=entry.beats;continue;
    }
    if(!entry)throw new Error(`Nothing to attach: ${line}`);
    if(line[0]==='?')entry.when.push(...line.slice(1).trim().split(/\s+/));
    else if(line[0]==='>')entry.ask=pair(line.slice(1));
    else if(line[0]==='*')entry.note=pair(line.slice(1));
    else if(line==='~')into=entry.tail;
    else if(line[0]==='-'){const keep=line.match(/ =([a-z_]+):([a-z_]+)$/);reply={say:pair(keep?line.slice(1,keep.index):line.slice(1)),keep:keep?[keep[1],keep[2]]:null,beats:[]};entry.replies.push(reply);into=reply.beats;}
    else{const found=line.match(/^([\w/]+): (.+)$/);if(!found)throw new Error(`Cannot read: ${line}`);
      if(entry.kind==='event'){const [by,face]=found[1].split('/');entry.takes[by]={face,...pair(found[2])};}else{const [by,face]=found[1].includes('/')?found[1].split('/'):[null,found[1]];into.push({...(by&&by!==who?{who:by}:{}),face,...pair(found[2])});}}
  }
  return entries;
}
export const SCRIPTS=Object.freeze(Object.fromEntries(Object.entries({bramm,edrin,ragna,kesh,veyra,gorvan,bounty_hunter,hedda}).map(([who,source])=>[who,Object.freeze(parseScript(source,who))])));
export const EVENTS=Object.freeze(parseScript(rumours,'tavern'));
export const TALKERS=Object.freeze(Object.keys(SCRIPTS));
export const entryOf=id=>{for(const list of Object.values(SCRIPTS)){const found=list.find(entry=>entry.id===id);if(found)return found;}return null;};
