// _shared/downlevel/exponentiation.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
var _of;
var log = [];
var box = {
  value: 3
};
var of = function of(x) {
  log.push(x);
  return x;
};
var count = 2;
count = Math.pow(count, 3);
box[_of = of("value")] = Math.pow(box[_of], of(2));
console.log(count, box.value, Math.pow(2, Math.pow(3, 2)), Math.pow(-2, 2), Math.pow(of(2), of(5)), Math.pow(2, -1), (count = Math.pow(count, 2)) + 1, log.join());