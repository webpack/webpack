console.log(_.sortedIndex([10, 20, 30, 40], 25));
var callback = function(value) { events.push(["callback", this === context, value]); return { valueOf: function() { events.push(["coerce", value]); return value * context.factor; } }; };
Object.defineProperty(callback, "call", { get: function() { events.push(["call", _.sortedIndex.arguments[2] === callback]); return Function.prototype.call; } });
console.log(_.sortedIndex([10, 20, 30], 20, callback, context));
console.log(_.sortedIndex([{ rank: 1 }, { rank: 3 }], { rank: 2 }, "rank", context));
console.log(_.sortedIndex([], 1));
console.log(JSON.stringify(events));
