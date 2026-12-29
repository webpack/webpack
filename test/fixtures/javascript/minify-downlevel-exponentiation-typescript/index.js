// _shared/downlevel/exponentiation.js compiled by TypeScript 5.9.3, target es5.
var _a, _b;
var log = [];
var box = { value: 3 };
var of = function (x) { log.push(x); return x; };
var count = 2;
count = Math.pow(count, 3);
(_a = box)[_b = of("value")] = Math.pow(_a[_b], of(2));
console.log(count, box.value, Math.pow(2, Math.pow(3, 2)), Math.pow((-2), 2), Math.pow(of(2), of(5)), Math.pow(2, -1), (count = Math.pow(count, 2)) + 1, log.join());
