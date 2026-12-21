function record(value) { return { live: function(arg) { return value + arg; }, dead: function(arg) { if (false) return value; return arg; } }; }
var result = record('R'); console.log(result.live('L'), result.dead('D'));
function nested(value) { return function(first) { if (false) console.log(value); return function(second) { return first + second; }; }; }
console.log(nested(99)(1)(2));
function structural(value) { var out; { let live = 7; var kept = value; out = function() { return live + kept; }; } return out; }
console.log(structural(3)());
function caught(value) { try { throw 4; } catch (error) { var saved = error; return function() { return saved + value; }; } }
console.log(caught(6)());
function pinned(value) { return function(arg) { return eval('value') + arg; }; }
console.log(pinned(5)(6));
