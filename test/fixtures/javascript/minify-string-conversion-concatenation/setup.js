var events = [];
var b = { [Symbol.toPrimitive](hint) { events.push("old b:" + hint); return "old"; } };
var a = { [Symbol.toPrimitive](hint) {
 events.push("a:" + hint);
 b = { [Symbol.toPrimitive](nextHint) { events.push("new b:" + nextHint); return "new"; } };
 return "first";
} };
