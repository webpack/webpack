function enumCode(code) { return code === 43 || code === 45 ? 1 : 0; }
var seen=[];
function charCodeAt(value,index) { seen.push("call"); return value.charCodeAt(index); }
function enumCall(token) { return charCodeAt(token.value,0) === 43 || charCodeAt(token.value,0) === 45 ? 1 : 0; }
function nestedAnd(value) { return value === 43 || (value != null && typeof value === "object") ? 1 : 0; }
function integer(value) { return (value|0) !== 0 || value === 0 ? 1 : 0; }
function doubled(value) { return !!value || value === 0 ? 1 : 0; }
function nullish(value) { return (value ?? 0) ? 1 : 0; }
for(var value of [undefined,null,0,false,{},NaN,1,43,45])console.log(enumCode(value),nestedAnd(value),integer(value),doubled(value),nullish(value));
for(var text of ["+","-","x"]) { var token={get value(){seen.push("get");return text}};console.log(enumCall(token)); }
console.log(seen.join("|"));
console.log(enumCode({valueOf(){throw new Error("no conversion")}}));
