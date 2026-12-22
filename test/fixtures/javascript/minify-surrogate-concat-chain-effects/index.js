var events = [];
var a = { toString: function() { events.push('a'); return 'A'; } };
var b = { toString: function() { events.push('b'); return 'B'; } };
function c() { events.push('c'); return { toString: function() { events.push('result'); return 'C'; } }; }
console.log("\uD800".concat(a).concat(b, c()).length, events.join(','));
events.length = 0;
console.log("\uDC00".concat(a).concat(b, c()).length, events.join(','));
events.length = 0;
console.log("\uD800\uDC00".concat(a).concat(b, c()).length, events.join(','));
