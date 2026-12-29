// _shared/downlevel/nullish-coalescing.js compiled by esbuild 0.27.7, target es2015.
var _a, _b, _c;
const log = [];
const note = (value) => {
  log.push(value);
  return value;
};
const pick = (value) => {
  if (value != null ? value : false) return "set";
  return value != null ? value : note("default");
};
for (const value of [0, "", false, null, void 0, "x"]) {
  const { a } = { a: value };
  console.log(pick(value), value != null ? value : "d", (value != null ? value : null) === null, !(value != null ? value : true), (_b = (_a = note(a)) != null ? _a : note("b")) != null ? _b : "c", ((_c = value == null ? void 0 : value.length) != null ? _c : -1) + 1);
  value != null ? value : note("unread");
}
console.log(JSON.stringify(log));
