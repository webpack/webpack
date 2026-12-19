var calls = 0;
var result = "";
function take(value) { result += value + ","; }
var key = { toString: function () { calls += 1; return "absent"; } };
take([][key]);
take([][key]);
var original = Array.prototype.toString;
Array.prototype.toString = function () { calls += 1; return "length"; };
try {
 take([][[]]);
 take([][[]]);
} finally {
 Array.prototype.toString = original;
}
console.log(calls, result);
