import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { GREETINGS, MOMENTS, PARTINGS, SCENES, HOME_LINES, BOND_WORDS, PLAIN_BOND } from '../dist/living/lines.js';
import { NAMING, NAMED_GREETINGS, NAMED_MOMENTS, NAMED_PARTINGS, NAMED_SCENES } from '../dist/living/names.js';
import { pageSentence, habitSentences } from '../dist/living/book.js';
import { blankMemory } from '../dist/living/memory.js';
import { REPUTATION_GREETINGS } from '../dist/talk/reputation.js';
import { SCRIPTS, EVENTS } from '../dist/talk/script.js';
import { DRINK_LINES } from '../dist/bar/company.js';
import { KEEPER_LINES } from '../dist/bar/innkeeper.js';
import { DUEL_OPPONENTS, localizeDuelOpponent } from '../dist/duel/opponents.js';
import { ADDRESSES_WRONGLY } from './hebrew-address.js';

// Everything written that a character says: {id, en, he}.
const flat=group=>Object.values(group).flat().map(([id,,en,he])=>({id,en,he}));
const drinks=Object.values(DRINK_LINES).flatMap(group=>[...group.yes,...group.no||[],...(group.back?[group.back]:[])]).map(([id,,en,he])=>({id,en,he}));
const talk=Object.values(SCRIPTS).flat().flatMap(e=>[...e.beats,...e.tail,...e.replies.flatMap(r=>r.beats)].map((b,i)=>({id:`${e.id}.${i}`,en:b.en,he:b.he})));
const news=EVENTS.flatMap(e=>Object.entries(e.takes).map(([by,b])=>({id:`${e.id}.${by}`,en:b.en,he:b.he})));
const scenes=[...SCENES,...NAMED_SCENES].flatMap(s=>s.lines.map(([,,en,he],i)=>({id:`${s.id}.${i}`,en,he})));
const toPlayer=[...[GREETINGS,MOMENTS,PARTINGS,NAMING,NAMED_GREETINGS,NAMED_MOMENTS,NAMED_PARTINGS,REPUTATION_GREETINGS,KEEPER_LINES].flatMap(flat),...drinks,...talk];
const all=[...toPlayer,...news,...scenes];

test('nobody shouts in capitals, and a pause is a pause',()=>{
  assert.ok(all.length>1300,`${all.length}`);for(const l of all)assert.doesNotMatch(l.en,/\b[A-Z]{3,}\b/,l.id);
  const trailing=all.filter(l=>/…/.test(l.en)).length;assert.ok(trailing<all.length*.04,`${trailing} of ${all.length}`);
});
test('nobody claims to have seen what the game does not track',()=>{
  // Where you looked, what your face or hands did, how you held the cards, what was in them.
  const unseen=/\byou(?:’ve)? (?:look(?:ed)?|glanced?|stared?) (?:at|away)|\byou(?:’re| were)? (?:blink|hesitat|flinch|trembl|breath)|\byour (?:hands?|fingers|eyes) (?:shook|shake|moved?|were)|\byou (?:had|were holding|held) (?:a|the) (?:(?:good|better|right) (?:card|hand|one)|King|Shield|Curse)\b|you got scared|you were (?:afraid|scared)|you nearly had it/i;
  for(const l of toPlayer)assert.doesNotMatch(l.en,unseen,`${l.id}: ${l.en}`);
});
test('the book speaks to the same one person',()=>{
  const name=()=>'ראגנה',source=fs.readFileSync(new URL('../dist/living/book.js',import.meta.url),'utf8'),kinds=new Set([...source.matchAll(/^    (\w+):/gm)].map(m=>m[1]));assert.ok(kinds.size>=20);
  for(const k of kinds)for(const n of [1,6]){const s=pageSentence({k,who:['ragna'],n},{language:'he',name});if(s)assert.doesNotMatch(s,ADDRESSES_WRONGLY,`${k}: ${s}`);}
  assert.deepEqual(habitSentences(blankMemory(),{language:'he'}),[]);assert.doesNotMatch([...source.matchAll(/'([^']*[א-ת][^']*)'/g)].map(m=>m[1]).join(' | '),ADDRESSES_WRONGLY);
  for(const words of [...Object.values(BOND_WORDS),PLAIN_BOND])for(const w of Object.values(words))assert.doesNotMatch(w.he,ADDRESSES_WRONGLY,w.he);
  for(const lines of Object.values(HOME_LINES))for(const [,he] of lines)assert.doesNotMatch(he,ADDRESSES_WRONGLY,he);
});
test('the quick remarks of the quieter regulars fit whoever says them',()=>{
  const app=fs.readFileSync(new URL('../dist/app.js',import.meta.url),'utf8'),shared=app.slice(app.indexOf('const dialogueHe='),app.indexOf('const tavernBanterEn='));
  assert.doesNotMatch(shared,ADDRESSES_WRONGLY);const anyone=app.slice(app.indexOf('const tavernBanterHe='),app.indexOf('const tavernBanterEn='));assert.doesNotMatch(anyone,/אני (?:צריך|צריכה|חושב|חושבת)/);
  for(const o of DUEL_OPPONENTS)for(const [kind,lines] of Object.entries(o.dialoguePools)){assert.doesNotMatch(lines.join(' '),ADDRESSES_WRONGLY,o.id);assert.equal(lines.length,localizeDuelOpponent(o,'en').dialoguePools[kind].length,`${o.id} ${kind}`);}
});
test('the address check itself',()=>{for(const bad of ['מה אתם עושים','זה שלכם.','ניצחתם!','אתה כאן','חיכיתי עליך'])assert.match(bad,ADDRESSES_WRONGLY);for(const good of ['ניצחת, יפה','זה שלך.','טוב לראות אותך','קשה מולך'])assert.doesNotMatch(good,ADDRESSES_WRONGLY);});
