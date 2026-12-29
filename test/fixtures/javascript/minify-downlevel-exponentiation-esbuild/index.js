// _shared/downlevel/exponentiation.js compiled by esbuild 0.27.7, target es2015.
var __pow = Math.pow;
var _a;
const log = [];
const box = { value: 3 };
const of = (x) => {
  log.push(x);
  return x;
};
let count = 2;
count = __pow(count, 3);
box[_a = of("value")] = __pow(box[_a], of(2));
console.log(count, box.value, __pow(2, __pow(3, 2)), __pow(-2, 2), __pow(of(2), of(5)), __pow(2, -1), (count = __pow(count, 2)) + 1, log.join());
