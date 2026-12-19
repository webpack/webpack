var calls = 0;
var result = "";
function take(value) { result += value + ","; }
Object.defineProperty(Array.prototype, "0", {
 configurable: true,
 get: function () { calls += 1; return 7; }
});
try {
 take([][0]);
 take([][0]);
} finally {
 delete Array.prototype[0];
}
console.log(calls, result);
