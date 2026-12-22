function owner({q:longName}) { return [{q:longName},longName]; }
function pair({b:first},{b:second}) { return [first,second]; }
function free({w:longName}) { return [longName,typeof w]; }
function defaults({x:first=7,nested:{b:second=8}}) { return [first,second]; }
var key = "dynamic";
function special({__proto__:proto,default:value,[key]:dynamic}) { return [proto,value,dynamic]; }
function pinned({r:longName}) { eval("longName"); return longName; }
console.log(JSON.stringify(owner({q:7})),JSON.stringify(pair({b:1},{b:2})));
console.log(JSON.stringify(free({w:3})),JSON.stringify(defaults({nested:{}})));
console.log(JSON.stringify(special(JSON.parse('{"__proto__":4,"default":5,"dynamic":6}'))));
console.log(pinned({r:9}));
