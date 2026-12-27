var binary = (function () { var n = 2; n *= 6; return n; })();
console.log(binary - 11);
var optional = (function () { var n = 2; n *= 6; return n; })();
console?.log(optional);
var nested = (function () { var n = 2; n *= 6; return n; })();
observe(observe(nested));
var member = (function () { var n = 2; n *= 6; return n; })();
console.log({ value: member }.value);
var thrown = (function () { var n = 2; n *= 6; return n; })();
try { observe(thrown); } catch (error) { console.log(error.message); }
console.log("after");
