// _shared/downlevel/exponentiation.js compiled by swc 1.15.47, target es5.
var _prop;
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
_prop = of("value"), box[_prop] = Math.pow(box[_prop], of(2));
console.log(count, box.value, Math.pow(2, Math.pow(3, 2)), Math.pow(-2, 2), Math.pow(of(2), of(5)), Math.pow(2, -1), (count = Math.pow(count, 2)) + 1, log.join());
