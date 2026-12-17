// Playing from a keyboard. Numbers pick what is in front of you (an answer, a card, a colour), Space does the
// one obvious thing (go on, draw, fire), the arrows walk along your hand and Escape steps back.
// The small number beside each thing is always in the page; styles.css shows it only under `.has-keys`.
// Letters are never used, so a Hebrew layout and an English one are the same keyboard.

// 1–9 are the first nine, 0 is the tenth, and Shift adds ten: hands grow long when the Curses come round.
export function keyNumber({code='',shiftKey=false,ctrlKey=false,metaKey=false,altKey=false}){
  if(ctrlKey||metaKey||altKey)return 0;const digit=/^(?:Digit|Numpad)(\d)$/.exec(code)?.[1];
  return digit===undefined?0:(+digit||10)+(shiftKey?10:0);
}
export const keyLabel=number=>number>20?'':`${number>10?'⇧':''}${number%10}`;
export const keyHTML=(label,className='')=>label?`<kbd class="key ${className}" aria-hidden="true">${label}</kbd>`:'';
export const spaceHTML=language=>keyHTML(language==='he'?'רווח':'Space','is-space');
// A mouse and a hovering pointer mean a computer, and a computer has keys. Anything else has to press one first;
// what a screen keyboard types into a field does not count.
export const looksLikeComputer=match=>!!match?.('(hover:hover) and (pointer:fine)')?.matches;
export const typing=target=>!!target?.closest?.('input:not([type=range]):not([type=checkbox]):not([type=radio]),textarea,select,[contenteditable]');
// Where the number under a card goes, from the card's own lean: the middle of the strip you can see, just below its edge.
export function keySpot({index,width,step,tilt=0,rise=0,last=false}){
  const seen=last?width:Math.min(width,step),x=seen/2-width/2,y=-.28*width,turn=tilt*Math.PI/180;
  return {x:index*step+width/2+x*Math.cos(turn)-y*Math.sin(turn),y:rise+x*Math.sin(turn)+y*Math.cos(turn)+.28*width};
}
