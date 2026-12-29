// _shared/downlevel/logical-assignment.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
var log = [];
var box = {
  get v() {
    log.push("get");
    return this.x;
  },
  set v(y) {
    log.push("set" + y);
    this.x = y;
  }
};
var of = function of() {
  log.push("of");
  return box;
};
for (var _i = 0, _arr = [null, 0, 1]; _i < _arr.length; _i++) {
  var _of, _of$v, _of2, _v, _of3, _box$y, _box$y2;
  var start = _arr[_i];
  box.x = start;
  (_of$v = (_of = of()).v) !== null && _of$v !== void 0 ? _of$v : _of.v = "n";
  console.log(box.x);
  box.x = start;
  (_of2 = of())[_v = "v"] || (_of2[_v] = "o");
  console.log(box.x);
  box.x = start;
  (_of3 = of()).v && (_of3.v = "a");
  console.log(box.x);
  var local = start;
  local !== null && local !== void 0 ? local : local = log.push("local");
  local || (local = "or");
  local && (local = local + 1);
  if (local !== null && local !== void 0 ? local : local = 0) console.log(local);
  console.log((_box$y = (_box$y2 = box.y) !== null && _box$y2 !== void 0 ? _box$y2 : box.y = start) !== null && _box$y !== void 0 ? _box$y : "none");
}
console.log(log.join());