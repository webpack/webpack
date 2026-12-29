// _shared/downlevel/logical-assignment.js compiled by esbuild 0.27.7, target es2015.
var _a, _b, _c, _d, _e, _f;
const log = [];
const box = { get v() {
  log.push("get");
  return this.x;
}, set v(y) {
  log.push("set" + y);
  this.x = y;
} };
const of = () => {
  log.push("of");
  return box;
};
for (const start of [null, 0, 1]) {
  box.x = start;
  (_b = (_a = of()).v) != null ? _b : _a.v = "n";
  console.log(box.x);
  box.x = start;
  (_c = of())["v"] || (_c["v"] = "o");
  console.log(box.x);
  box.x = start;
  (_d = of()).v && (_d.v = "a");
  console.log(box.x);
  let local = start;
  local != null ? local : local = log.push("local");
  local || (local = "or");
  local && (local = local + 1);
  if (local != null ? local : local = 0) console.log(local);
  console.log((_f = (_e = box.y) != null ? _e : box.y = start) != null ? _f : "none");
}
console.log(log.join());
