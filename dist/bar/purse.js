// The player's purse and what stands on the table. One small versioned record in this
// browser, apart from settings and from the tavern's book: a new book or a settings
// reset never touches a coin.
//
// Every change is a transaction: read what is stored now, work out the next state in
// full, write it, and only then call it done. A payment has an id, so a double tap, a
// reload or a second tab cannot pay twice. If it cannot be written, nothing was spent.
import { DRY, itemOf } from './catalog.js';
import { PEOPLE } from '../living/memory.js';
import { cleanName } from '../living/names.js';

export const PURSE_KEY='taki-pocket-purse',PURSE_BACKUP='taki-pocket-purse-prev',PURSE_VERSION=1;
export const OPENING_COINS=15,MAX_COINS=999999;
// What a match is worth: the points you took are coins, and whoever wins it takes the pot.
export const POT=Object.freeze({duel:5,tavern:10,quick:3});
const LIMITS={ledger:60,heard:40},EVENING=10*3600000;
const object=value=>value&&typeof value==='object'&&!Array.isArray(value)?value:{},list=value=>Array.isArray(value)?value:[];
const int=(value,min=0,max=1e9)=>Number.isFinite(value)?Math.min(max,Math.max(min,Math.round(value))):min,when=value=>int(value,0,8.64e15),text=(value,limit=60)=>typeof value==='string'?value.slice(0,limit):'';

export const blankPurse=()=>({v:PURSE_VERSION,coins:0,ledger:[],table:{you:null,guests:{}},rounds:0,keeper:{visits:0,lastAt:0,giftAt:-99,matches:0},company:{ids:[],at:0,mode:'',won:false,champion:'',margin:0},heard:[],mine:{}});
const cleanGlass=value=>{const raw=object(value);return itemOf(raw.item)?.kind==='drink'?{item:raw.item,sips:int(raw.sips,0,DRY),at:when(raw.at),by:text(raw.by,20)||'you'}:null;};
export function cleanPurse(value){
  const raw=object(value);if(!Number.isInteger(raw.v)||raw.v<1||raw.v>PURSE_VERSION||!Number.isFinite(raw.coins))return null;
  const purse=blankPurse();purse.coins=int(raw.coins,0,MAX_COINS);purse.rounds=int(raw.rounds);
  purse.ledger=list(raw.ledger).map(object).filter(entry=>text(entry.id)).map(entry=>({id:text(entry.id,80),at:when(entry.at),k:text(entry.k,12),n:int(entry.n,-MAX_COINS,MAX_COINS),...(text(entry.item)?{item:text(entry.item,40)}:{})})).slice(-LIMITS.ledger);
  purse.table.you=cleanGlass(object(raw.table).you);for(const id of PEOPLE){const glass=cleanGlass(object(object(raw.table).guests)[id]);if(glass)purse.table.guests[id]={...glass,count:int(raw.table.guests[id].count,1,9)};}
  const keeper=object(raw.keeper);purse.keeper={visits:int(keeper.visits),lastAt:when(keeper.lastAt),giftAt:int(keeper.giftAt,-99),matches:int(keeper.matches),...(cleanName(keeper.calls)?{calls:cleanName(keeper.calls)}:{})};
  purse.company={ids:list(object(raw.company).ids).filter(id=>PEOPLE.includes(id)).slice(0,5),at:when(object(raw.company).at),mode:['duel','tavern'].includes(object(raw.company).mode)?raw.company.mode:'',won:!!object(raw.company).won,champion:text(object(raw.company).champion,24),margin:int(object(raw.company).margin,0,999)};for(const [id,n] of Object.entries(object(raw.mine)))if(itemOf(id)&&int(n))purse.mine[id]=int(n,0,99999);purse.heard=list(raw.heard).map(id=>text(id,48)).filter(Boolean).slice(-LIMITS.heard);
  return purse;
}
// There were no coins before the bar opened. Whoever already plays here finds that the
// house kept something for them: a little for each match they won, within reason.
export function openingPurse({duels=0,taverns=0}={},at=Date.now()){const coins=OPENING_COINS+Math.min(60,int(duels)*2+int(taverns)*4),purse=blankPurse();return {...purse,coins,ledger:[{id:'open',at,k:'open',n:coins}]};}

const parse=(storage,key)=>{try{const raw=storage.getItem(key);return raw?JSON.parse(raw):null;}catch{return undefined;}};
// → {purse, readOnly}. A purse from a newer version is left alone; a damaged one falls back to the last good copy.
export function loadPurse(storage=globalThis.localStorage,history={}){
  const found=parse(storage,PURSE_KEY);
  if(found&&Number.isInteger(found.v)&&found.v>PURSE_VERSION)return {purse:{...blankPurse(),coins:int(found.coins,0,MAX_COINS)},readOnly:true};
  const purse=cleanPurse(found)||cleanPurse(parse(storage,PURSE_BACKUP));
  return {purse:purse||openingPurse(history),readOnly:false,fresh:!purse};
}
export function savePurse(purse,storage=globalThis.localStorage){
  try{const current=storage.getItem(PURSE_KEY),next=JSON.stringify(purse);if(current&&current!==next&&cleanPurse(parse(storage,PURSE_KEY)))storage.setItem(PURSE_BACKUP,current);storage.setItem(PURSE_KEY,next);return storage.getItem(PURSE_KEY)===next;}catch{return false;}
}
const known=(purse,id)=>purse.ledger.some(entry=>entry.id===id);
const enter=(purse,entry)=>({...purse,coins:purse.coins+entry.n,ledger:[...purse.ledger,entry].slice(-LIMITS.ledger)});

// Everything that changes the purse goes through one of these. They return {ok, purse, why}.
export function payOut(purse,{id,coins,at=Date.now()}){
  if(!id||known(purse,id))return {ok:false,purse,why:'repeated'};const n=Math.min(int(coins),MAX_COINS-purse.coins);
  const next=enter(purse,{id,at,k:'win',n});return {ok:true,purse:{...next,keeper:{...next.keeper,matches:next.keeper.matches+1}},coins:n};
}
// What paying for each kind of thing does. `to` is a list of 'you' and people's ids.
const DELIVER={
  drink(purse,{item,to,at,by='you'}){
    const table={you:purse.table.you,guests:{...purse.table.guests}},glass={item:item.id,sips:0,at,by};
    for(const who of to)if(who==='you')table.you=glass;else{const old=table.guests[who];table.guests[who]={...glass,count:Math.min(9,(old&&at-old.at<EVENING?old.count:0)+1)};}
    return {...purse,table};
  }
};
// An order: {id, item, to:[…], at}. The price is always the catalogue's, never the caller's.
export function priceOf(itemId,people){const item=itemOf(itemId);return item&&people>0?item.price*people:NaN;}
export function buy(purse,{id,item:itemId,to,at=Date.now(),round=false}){
  const item=itemOf(itemId),who=[...new Set(list(to))];
  if(!id||!item||!DELIVER[item.kind]||!who.length||who.some(one=>one!=='you'&&!PEOPLE.includes(one)))return {ok:false,purse,why:'invalid'};
  if(known(purse,id))return {ok:false,purse,why:'repeated'};
  const total=priceOf(itemId,who.length);if(!(total>=0)||total>purse.coins)return {ok:false,purse,why:'short',short:total-purse.coins};
  const next=DELIVER[item.kind](enter(purse,{id,at,k:round?'round':'buy',n:-total,item:item.id}),{item,to:who,at});if(who.includes('you'))next.mine={...next.mine,[item.id]:(next.mine?.[item.id]||0)+1};return {ok:true,purse:round?{...next,rounds:next.rounds+1}:next,total};
}
// A drink somebody else paid for: the house, or a regular who owed you one.
export function accept(purse,{id,item:itemId,by='house',at=Date.now()}){
  const item=itemOf(itemId);if(!id||!item||known(purse,id))return {ok:false,purse,why:item?'repeated':'invalid'};
  const next=DELIVER[item.kind](enter(purse,{id,at,k:by==='house'?'gift':'treat',n:0,item:item.id}),{item,to:['you'],at,by});
  return {ok:true,purse:by==='house'?{...next,keeper:{...next.keeper,giftAt:next.keeper.matches}}:next};
}

// The evening goes on and the glasses go down. Once a hand.
const sip=glass=>glass&&{...glass,sips:Math.min(DRY,glass.sips+1)};
export const drinkUp=(purse,present=[])=>({...purse,table:{you:sip(purse.table.you),guests:Object.fromEntries(Object.entries(purse.table.guests).map(([id,glass])=>[id,present.includes(id)?sip(glass):glass]))}});
// Sitting down to a new match: dry glasses and yesterday's are cleared away, and so are the drinks of people who are not here.
export function clearTable(purse,present=[],at=Date.now()){
  const stays=glass=>glass&&glass.sips<DRY&&at-glass.at<EVENING;
  return {...purse,table:{you:stays(purse.table.you)?purse.table.you:null,guests:Object.fromEntries(Object.entries(purse.table.guests).filter(([id,glass])=>present.includes(id)&&stays(glass)))}};
}
// What you usually have: read from what you bought yourself, once there is a habit to speak of.
export function favouriteOf(purse){const [first,second]=Object.entries(purse.mine||{}).sort(([,a],[,b])=>b-a);return first&&first[1]>=3&&first[1]>(second?.[1]||0)?first[0]:null;}
export const tonight=(glass,at=Date.now())=>!!glass&&at-glass.at<EVENING;
export const noteHeard=(purse,ids)=>({...purse,heard:[...purse.heard.filter(id=>!ids.includes(id)),...ids].slice(-LIMITS.heard)});
