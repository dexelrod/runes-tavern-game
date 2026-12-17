// Your progress as one line of text: copy it here, paste it there.
//
//   RUNES1.<z|p><base64url of the record><7 characters of checksum>
//
// The line carries what the tavern knows (the book, the purse, Duel records, your name, portrait and
// form of address, what you have been taught). It leaves out what belongs to a device: settings, and a match that is
// still being played. Everything read from a line is treated as a stranger's handwriting: it is
// checked, then rebuilt field by field by the same cleaners that read storage.
import { PEOPLE, LIVING_BACKUP, LIVING_KEY, LIVING_VERSION, blankMemory, cleanMemory } from '../living/memory.js';
import { PURSE_BACKUP, PURSE_KEY, PURSE_VERSION, cleanPurse } from '../bar/purse.js';
import { cleanName } from '../living/names.js';
import { cleanAvatar } from '../identity/avatars.js';
import { cleanAddress } from '../identity/address.js';

export const PROGRESS_VERSION=1,BEFORE_KEY='taki-pocket-before-code',SETTINGS_KEY='taki-pocket-settings',MATCH_KEY='taki-pocket-match';
const MARK='RUNES',SUM=7,LIMIT={text:120000,record:400000};
const object=value=>value&&typeof value==='object'&&!Array.isArray(value)?value:{},list=value=>Array.isArray(value)?value:[];
const int=(value,max=1e6)=>Number.isFinite(value)?Math.min(max,Math.max(0,Math.round(value))):0;
const ids=(value,cap)=>[...new Set(list(value).filter(id=>typeof id==='string'&&/^[\w-]{1,60}$/.test(id)))].slice(-cap);
const trim=value=>JSON.parse(JSON.stringify(value,(key,item)=>typeof item==='number'&&!Number.isInteger(item)?Math.round(item*100)/100:item));

/* ───────────── What goes in ───────────── */
export function gatherProgress({memory,purse,settings,at=Date.now()}){
  // Only lines still resting are worth carrying, and the ledger's job (nothing is paid twice) ends with this device.
  const {arrivedAt,copiedAt,...book}=memory,lines=Object.fromEntries(Object.entries(memory.lines).filter(([,night])=>memory.evenings+1-night<12));
  return trim({v:PROGRESS_VERSION,at,name:cleanName(settings.playerName),avatar:cleanAvatar(settings.avatarId),address:cleanAddress(settings.addressForm),memory:{...book,lines},
    purse:{...purse,ledger:[],table:{you:null,guests:{}}},records:settings.duelRecords||{},heard:settings.heardBanter||[],met:Object.keys(settings.charactersMet||{}).filter(id=>settings.charactersMet[id]),taught:settings.lessonsTaught||[],title:settings.gorvanTitleStep||0});
}
// → a progress record made only of valid parts, or null.
export function cleanProgress(value){
  const raw=object(value),memory=cleanMemory(raw.memory),purse=cleanPurse(raw.purse);if(raw.v!==PROGRESS_VERSION||!memory||!purse)return null;
  const records={};for(const id of PEOPLE){const record=object(object(raw.records)[id]),played=int(record.played);if(played)records[id]={played,won:Math.min(played,int(record.won))};}
  return {v:PROGRESS_VERSION,at:int(raw.at,8.64e15),name:cleanName(raw.name),avatar:cleanAvatar(raw.avatar),address:cleanAddress(raw.address),memory:{...memory,arrivedAt:0,copiedAt:0},purse:{...purse,ledger:[],table:{you:null,guests:{}}},records,heard:ids(raw.heard,400),met:list(raw.met).filter(id=>PEOPLE.includes(id)),taught:ids(raw.taught,60),title:int(raw.title,4)};
}
// The few facts that tell one tavern from another.
export function aboutProgress({name,avatar='',address='neutral',memory,purse}){return {name,avatar,address,matches:memory.evenings,wins:memory.duels.won+memory.tavern.won+memory.quick.won,coins:purse.coins,keepsakes:memory.keepsakes.length};}

/* ───────────── The line itself ───────────── */
function checksum(bytes){ // FNV-1a, 32 bits, in seven characters
  let hash=0x811c9dc5;for(const byte of bytes){hash^=byte;hash=Math.imul(hash,0x01000193);}
  return (hash>>>0).toString(36).padStart(SUM,'0');
}
const toText=bytes=>{let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(raw).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');};
const toBytes=text=>Uint8Array.from(atob(text.replace(/-/g,'+').replace(/_/g,'/')),char=>char.charCodeAt(0));
// Reads a stream to its end, or gives up once it grows past what a real record could be.
async function pour(bytes,stream){
  const reader=new Blob([bytes]).stream().pipeThrough(stream).getReader(),parts=[];let size=0;
  for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>LIMIT.record){await reader.cancel().catch(()=>{});throw new Error('too long');}parts.push(value);}
  const out=new Uint8Array(size);let at=0;for(const part of parts){out.set(part,at);at+=part.length;}return out;
}
export async function writeCode(progress){
  let bytes=new TextEncoder().encode(JSON.stringify(progress)),kind='p';
  if(typeof CompressionStream==='function')try{bytes=await pour(bytes,new CompressionStream('deflate-raw'));kind='z';}catch{/* an older browser: the plain form is longer, and just as good */}
  const body=kind+toText(bytes);return `${MARK}${PROGRESS_VERSION}.${body}${checksum(new TextEncoder().encode(body))}`;
}
// → {ok, progress} or {ok:false, why}: 'empty', 'none' (no code in there), 'cut' (a piece is missing or
// changed), 'newer' (from a later version), 'old' (this browser cannot unpack it).
export async function readCode(text){
  // Messengers wrap long lines, add invisible characters and quote what they carry.
  const plain=String(text??'').slice(0,LIMIT.text*2).replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]+/g,''),whole=plain.replace(/\s+/g,'');if(!whole)return {ok:false,why:'empty'};
  // As it stands first (words may follow the code), then with the line breaks taken out.
  const sound=match=>match&&match[2].length>SUM&&checksum(new TextEncoder().encode(match[2].slice(0,-SUM)))===match[2].slice(-SUM),code=/RUNES(\d{1,3})\.([A-Za-z0-9_-]*)/;
  const inside=plain.match(code),found=sound(inside)?inside:whole.match(code);if(!found)return {ok:false,why:'none'};
  if(+found[1]>PROGRESS_VERSION)return {ok:false,why:'newer'};
  const all=found[2],body=all.slice(0,-SUM);
  if(all.length<SUM+8||all.length>LIMIT.text||!sound(found))return {ok:false,why:'cut'};
  if(body[0]==='z'&&typeof DecompressionStream!=='function')return {ok:false,why:'old'};
  try{
    let bytes=toBytes(body.slice(1));if(body[0]==='z')bytes=await pour(bytes,new DecompressionStream('deflate-raw'));
    const raw=JSON.parse(new TextDecoder().decode(bytes));
    if(object(raw.memory).v>LIVING_VERSION||object(raw.purse).v>PURSE_VERSION)return {ok:false,why:'newer'};
    const progress=cleanProgress(raw);return progress?{ok:true,progress}:{ok:false,why:'cut'};
  }catch{return {ok:false,why:'cut'};}
}

/* ───────────── Moving in ───────────── */
// Replaces the progress in this browser: all of it, or none of it. `before` is the code of what was here,
// kept so the move can be taken back. → {ok, memory, purse, settings}
export function moveIn(progress,{settings,before='',at=Date.now(),storage=globalThis.localStorage}){
  const memory={...blankMemory(),...progress.memory,arrivedAt:at},purse=progress.purse;
  const next={...settings,playerName:progress.name,avatarId:progress.avatar,addressForm:progress.address,bookSigned:!!progress.avatar||progress.address!=='neutral',duelRecords:progress.records,heardBanter:progress.heard,charactersMet:Object.fromEntries(progress.met.map(id=>[id,true])),lessonsTaught:progress.taught,gorvanTitleStep:progress.title};
  // The backups follow, so a damaged copy can never bring the old tavern back.
  const writes={[BEFORE_KEY]:before||null,[MATCH_KEY]:null,[LIVING_KEY]:JSON.stringify(memory),[LIVING_BACKUP]:JSON.stringify(memory),[PURSE_KEY]:JSON.stringify(purse),[PURSE_BACKUP]:JSON.stringify(purse),[SETTINGS_KEY]:JSON.stringify(next)};
  const was={},put=(key,value)=>value===null?storage.removeItem(key):storage.setItem(key,value);
  try{for(const key of Object.keys(writes))was[key]=storage.getItem(key);for(const [key,value] of Object.entries(writes)){put(key,value);if(storage.getItem(key)!==value)throw new Error('not written');}}
  catch{
    // Make room first, then put everything back as it was.
    for(const key of Object.keys(was))try{storage.removeItem(key);}catch{/* nothing more to do */}
    for(const [key,value] of Object.entries(was))if(value!==null)try{storage.setItem(key,value);}catch{/* nothing more to do */}
    return {ok:false};
  }
  return {ok:true,memory,purse,settings:next};
}
export const codeBefore=(storage=globalThis.localStorage)=>{try{return storage.getItem(BEFORE_KEY)||'';}catch{return'';}};
