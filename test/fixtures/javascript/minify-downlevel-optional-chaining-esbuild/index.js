// _shared/downlevel/optional-chaining.js compiled by esbuild 0.27.7, target es2015.
var _a, _b, _c, _d, _e, _f;
const log = [];
const target = { n: 0, deep: { list: [1, 2], call(x) {
  log.push(x);
  return this === target.deep;
} }, get got() {
  log.push("get");
  return this.deep;
} };
for (const value of [target, null, void 0, { deep: null }]) {
  const key = "deep";
  if ((_b = (_a = value == null ? void 0 : value.deep) == null ? void 0 : _a.call) == null ? void 0 : _b.call(_a, "tested")) log.push("then");
  else log.push("else");
  (_c = value == null ? void 0 : value.got) == null ? void 0 : _c.call("unread");
  log.push((_e = (_d = value == null ? void 0 : value[key]) == null ? void 0 : _d.list) == null ? void 0 : _e[1], value == null ? true : delete value.n, typeof (value == null ? void 0 : value.deep), !(value == null ? void 0 : value.deep), (_f = value == null ? void 0 : value.deep) == null ? void 0 : _f.list.length);
}
const early = (value) => {
  var _a2, _b2;
  if ((_a2 = value == null ? void 0 : value.deep) == null ? void 0 : _a2.list) return "early";
  (_b2 = value == null ? void 0 : value.missing) == null ? void 0 : _b2.call(value, log.push("never"));
  return "late";
};
console.log(early(target), early(null), JSON.stringify(log));
