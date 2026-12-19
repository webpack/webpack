console.log("fraction", (1.23).toFixed(-0.9));
console.log("negative-zero", (1.23).toFixed(-0));
console.log("non-finite", Infinity.toExponential(-1), NaN.toPrecision(-1));
var absent = null;
absent?.log((1.23).toFixed(-1));
console.log("after-optional");
false && (1.23).toFixed(-1);
console.log("after-logical");
var lazy = function () { return (1.23).toFixed(-1); };
console.log("after-delayed", typeof lazy);
var object = { toFixed: function () { return "custom"; } };
console.log("receiver", object.toFixed(-1));
var trace = [];
var digits = { valueOf: function () { trace.push("digits"); return 0; } };
console.log("converted", (1.23).toFixed(digits));
try {
 (1.23).toFixed(-1, trace.push("extra"));
 trace.push("unreached-extra");
} catch (error) { trace.push(error.name); }
console.log(trace.join(","));
