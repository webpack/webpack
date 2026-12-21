function repeated() { const s = "01234567890123456789"; return s+s+s+s+s; }
console.log(repeated());
function mixed(value) { const s = "0123456789"; return s+s+value+s; }
console.log(mixed({toString(){ console.log("convert");return "X";}}));
function changed() { let s = "0123456789"; s = "changed"; return s+s+s; }
console.log(changed());
function captured() { const s = "0123456789"; return [()=>s,s+s+s]; }
const pair=captured();console.log(pair[0](),pair[1]);
function extra() { const s = "0123456789"; console.log(s); return s+s+s; }
console.log(extra());
function evaluated() { const s = "0123456789"; eval("console.log(s)"); return s+s+s; }
console.log(evaluated());
