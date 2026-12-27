var changed = (function () { var n = 2; n *= 6; return n; })();
changed = 8;
observe(changed);
var twice = (function () { var n = 2; n *= 6; return n; })();
observe(twice);
observe(twice);
observe(before);
var before = (function () { var n = 2; n *= 6; return n; })();
var held = (function () { var n = 2; n *= 6; return n; })();
function capture() { return held; }
observe(capture());
try { observe(lexical); } catch (error) { console.log("tdz", error.name); }
let lexical = (function () { var n = 2; n *= 6; return n; })();
console.log("after");
