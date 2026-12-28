var count = 0;
var value = { get next() { console.log("get", ++count); return count; } };
function choose(source) { switch (source.next) { case 1: return "hit"; } return "miss"; }
console.log(choose(value), choose(value));
