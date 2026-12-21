function check(action) {
 try { console.log(action()); } catch (error) { console.log(error.name, error.message); }
}
check(function () { return Math.pow(2n, 3n); });
check(function () { return +Math.pow(2n, 3n); });
check(function () { return 1 + Math.pow(2n, 3n); });
check(function () { return class extends Math.pow(2n, 3n) {}; });
check(function () { return class { static [Math.pow(2n, 3n)]() {} }; });
check(function () { return Math.pow(2n, (console.log('argument'), 3n)); });
(function (Math) { console.log(Math.pow(2n, 3n)); })({pow: function (a, b) { return a + b; }});
const original = Math.pow;
try {
 Math.pow = function (a, b) { console.log('replacement'); return a + b; };
 console.log(Math.pow(2n, 3n));
} finally { Math.pow = original; }
