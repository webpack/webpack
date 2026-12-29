// _shared/downlevel/async-generators.js compiled by esbuild 0.27.7, target es2015.
var __knownSymbol = (name, symbol) => (symbol = Symbol[name]) ? symbol : /* @__PURE__ */ Symbol.for("Symbol." + name);
var __typeError = (msg) => {
  throw TypeError(msg);
};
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
var __await = function(promise, isYieldStar) {
  this[0] = promise;
  this[1] = isYieldStar;
};
var __asyncGenerator = (__this, __arguments, generator) => {
  var resume = (k, v, yes, no) => {
    try {
      var x = generator[k](v), isAwait = (v = x.value) instanceof __await, done = x.done;
      Promise.resolve(isAwait ? v[0] : v).then((y) => isAwait ? resume(k === "return" ? k : "next", v[1] ? { done: y.done, value: y.value } : y, yes, no) : yes({ value: y, done })).catch((e) => resume("throw", e, yes, no));
    } catch (e) {
      no(e);
    }
  }, method = (k, call, wait, clear) => it[k] = (x) => (call = new Promise((yes, no, run) => (run = () => resume(k, x, yes, no), q ? q.then(run) : run())), clear = () => q === wait && (q = 0), q = wait = call.then(clear, clear), call), q, it = {};
  return generator = generator.apply(__this, __arguments), it[__knownSymbol("asyncIterator")] = () => it, method("next"), method("throw"), method("return"), it;
};
var __yieldStar = (value) => {
  var obj = value[__knownSymbol("asyncIterator")], isAwait = false, method, it = {};
  if (obj == null) {
    obj = value[__knownSymbol("iterator")]();
    method = (k) => it[k] = (x) => obj[k](x);
  } else {
    obj = obj.call(value);
    method = (k) => it[k] = (v) => {
      if (isAwait) {
        isAwait = false;
        if (k === "throw") throw v;
        return v;
      }
      isAwait = true;
      return {
        done: false,
        value: new __await(new Promise((resolve) => {
          var x = obj[k](v);
          if (!(x instanceof Object)) __typeError("Object expected");
          resolve(x);
        }), 1)
      };
    };
  }
  return it[__knownSymbol("iterator")] = () => it, method("next"), "throw" in obj ? method("throw") : it.throw = (x) => {
    throw x;
  }, "return" in obj && method("return"), it;
};
var __forAwait = (obj, it, method) => (it = obj[__knownSymbol("asyncIterator")]) ? it.call(obj) : (obj = obj[__knownSymbol("iterator")](), it = {}, method = (key, fn) => (fn = obj[key]) && (it[key] = (arg) => new Promise((yes, no, done) => (arg = fn.call(obj, arg), done = arg.done, Promise.resolve(arg.value).then((value) => yes({ value, done }), no)))), method("next"), method("return"), it);
const log = [];
function source(n) {
  return __asyncGenerator(this, null, function* () {
    try {
      for (let i = 0; i < n; i++) {
        const sent = yield yield new __await(Promise.resolve(i));
        if (sent) log.push(sent);
      }
    } finally {
      log.push("closed" + n);
    }
  });
}
function outer() {
  return __asyncGenerator(this, null, function* () {
    yield* __yieldStar(source(2));
    yield "last";
  });
}
(() => __async(null, null, function* () {
  const found = [];
  try {
    for (var iter = __forAwait(outer()), more, temp, error; more = !(temp = yield iter.next()).done; more = false) {
      const x = temp.value;
      found.push(x);
    }
  } catch (temp) {
    error = [temp];
  } finally {
    try {
      more && (temp = iter.return) && (yield temp.call(iter));
    } finally {
      if (error)
        throw error[0];
    }
  }
  try {
    for (var iter2 = __forAwait(source(5)), more2, temp2, error2; more2 = !(temp2 = yield iter2.next()).done; more2 = false) {
      const x = temp2.value;
      if (x === 1) continue;
      if (x > 2) break;
      found.push(x);
    }
  } catch (temp2) {
    error2 = [temp2];
  } finally {
    try {
      more2 && (temp2 = iter2.return) && (yield temp2.call(iter2));
    } finally {
      if (error2)
        throw error2[0];
    }
  }
  try {
    for (var iter3 = __forAwait([Promise.resolve("p"), "q"]), more3, temp3, error3; more3 = !(temp3 = yield iter3.next()).done; more3 = false) {
      const x = temp3.value;
      found.push(x);
    }
  } catch (temp3) {
    error3 = [temp3];
  } finally {
    try {
      more3 && (temp3 = iter3.return) && (yield temp3.call(iter3));
    } finally {
      if (error3)
        throw error3[0];
    }
  }
  const it = source(3);
  yield it.next();
  yield it.next("sent");
  yield it.return();
  try {
    try {
      for (var iter4 = __forAwait(source(1)), more4, temp4, error4; more4 = !(temp4 = yield iter4.next()).done; more4 = false) {
        const x = temp4.value;
        throw new Error("t" + x);
      }
    } catch (temp4) {
      error4 = [temp4];
    } finally {
      try {
        more4 && (temp4 = iter4.return) && (yield temp4.call(iter4));
      } finally {
        if (error4)
          throw error4[0];
      }
    }
  } catch (error5) {
    found.push(error5.message);
  }
  console.log(found.join(), log.join());
}))();
