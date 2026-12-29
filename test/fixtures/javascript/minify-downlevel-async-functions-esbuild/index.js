// _shared/downlevel/async-functions.js compiled by esbuild 0.27.7, target es2015.
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
const log = [];
const wait = (x, fail) => Promise.resolve().then(() => {
  if (fail) throw new Error(x);
  return x;
});
function main(_0) {
  return __async(this, arguments, function* (a) {
    log.push("start");
    const first = yield wait("one");
    if (first !== "one") return "never";
    try {
      yield wait("two", true);
      log.push("missed");
    } catch (error) {
      log.push(error.message);
    } finally {
      log.push(yield wait("finally"));
    }
    for (const x of [1, 2]) {
      if (x === 2 && (yield wait(x))) break;
      log.push(x + (yield x));
    }
    return (yield wait(arguments.length)) + a;
  });
}
const object = { v: 4, read() {
  return __async(this, null, function* () {
    var _a;
    const inner = () => __async(this, null, function* () {
      var _a2;
      return (_a2 = yield wait(this.v)) == null ? void 0 : _a2.toFixed(1);
    });
    return (_a = yield inner()) != null ? _a : "none";
  });
} };
main(10).then((value) => {
  log.push(value);
  return object.read();
}).then((value) => {
  console.log(value, log.join());
  return Promise.all([wait("x", true).catch((e) => e.message), (() => __async(null, null, function* () {
    throw 5;
  }))().catch((e) => e)]);
}).then((all) => console.log(all.join()));
log.push("sync");
