const events = [];
function* inner() {
	try { yield 1; yield 2; return "inner"; }
	finally { events.push("inner finally"); yield "cleanup"; }
}
function* outer() {
	try { return yield* inner(); }
	finally { events.push("outer finally"); }
}
let iterator = outer();
console.log(JSON.stringify(iterator.next()), JSON.stringify(iterator.return("done")));
console.log(JSON.stringify(iterator.next()), JSON.stringify(iterator.next()), events.join("|"));
events.length = 0;
iterator = outer();
console.log(JSON.stringify(iterator.next()), JSON.stringify(iterator.throw(new TypeError("body"))));
try { console.log(JSON.stringify(iterator.next())); } catch (error) { console.log(error.name); }
console.log(events.join("|"), JSON.stringify(iterator.next()));
