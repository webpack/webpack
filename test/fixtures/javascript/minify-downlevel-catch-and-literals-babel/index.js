// _shared/downlevel/catch-and-literals.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var log = [];
var attempt = function attempt(run) {
  try {
    return run();
  } catch (_unused) {
    return "caught";
  } finally {
    log.push("f");
  }
};
console.log(attempt(function () {
  throw 1;
}), attempt(function () {
  return 2;
}), 5, 15, 1000, "a", 0xffff);
var i = 3;
do {
  try {
    if (i === 2) continue;
    log.push(i);
  } catch (_unused2) {}
} while (--i);
console.log(log.join());
var typed = function typed(x) {
  return _typeof(x) === "symbol" ? "symbol" : _typeof(x);
};
console.log(typed(Symbol()), typed(null));