// _shared/downlevel/catch-and-literals.js compiled by esbuild 0.27.7, target es2015.
const log = [];
const attempt = (run) => {
  try {
    return run();
  } catch (e) {
    return "caught";
  } finally {
    log.push("f");
  }
};
console.log(attempt(() => {
  throw 1;
}), attempt(() => 2), 5, 15, 1e3, "a", 65535);
let i = 3;
do {
  try {
    if (i === 2) continue;
    log.push(i);
  } catch (e) {
  }
} while (--i);
console.log(log.join());
const typed = (x) => typeof x === "symbol" ? "symbol" : typeof x;
console.log(typed(/* @__PURE__ */ Symbol()), typed(null));
