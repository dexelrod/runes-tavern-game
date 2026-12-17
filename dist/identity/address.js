// How the tavern speaks to you in Hebrew: as to a man, as to a woman, or in wording that does not choose.
// It changes written Hebrew only. English has one form, and recordings say what they say.
//
// There is one form at a time, like the language, so it is set once (app.js) and asked for where the
// words are. Neutral is always the text in the source, so nothing can be missing: a line without a
// masculine or feminine wording simply stays as it is.
import { LINES } from './address-lines.js';

export const ADDRESS_FORMS=Object.freeze(['masculine','feminine','neutral']),DEFAULT_ADDRESS='neutral';
export const cleanAddress=value=>ADDRESS_FORMS.includes(value)?value:DEFAULT_ADDRESS;
export const ADDRESS_LABELS=Object.freeze({
  masculine:Object.freeze({en:'Masculine',he:'לשון זכר'}),feminine:Object.freeze({en:'Feminine',he:'לשון נקבה'}),neutral:Object.freeze({en:'Neutral',he:'ניסוח ניטרלי'})
});
let form=DEFAULT_ADDRESS;
export const setAddress=value=>{form=cleanAddress(value);return form;};
export const addressForm=()=>form;

// {masculine, feminine, neutral} → the words for this player. A plain string is the same for everyone.
export const formOf=(words,which=form)=>typeof words==='string'?words:words?.[which]||words?.neutral||'';
// For interface text, neutral first: toYou("שחקו","שחק","שחקי"). With two, the second fits a man and a woman alike.
export const toYou=(neutral,masculine,feminine=masculine)=>formOf({neutral,masculine,feminine});

// For written dialogue, which is kept in its neutral wording: the whole line, rewritten for a man or a
// woman where that reads better (address-lines.js). Looked up before names are filled in.
const BOOK=new Map(LINES.map(([neutral,masculine,feminine])=>[neutral,Object.freeze({neutral,masculine,feminine})]));
export const addressed=text=>BOOK.has(text)?formOf(BOOK.get(text)):text;
