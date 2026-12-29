// _shared/downlevel/class-fields.js compiled by esbuild 0.27.7, target es2015.
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var _a;
const log = [];
const note = (x) => {
  log.push(x);
  return x;
};
_a = note("key");
const _Base = class _Base {
  constructor() {
    __publicField(this, "a", note("a"));
    __publicField(this, _a, 1);
    __publicField(this, "arrow", () => this.a);
  }
};
__publicField(_Base, "s", note("static"));
_Base.block = _Base.s + "block";
note("block");
let Base = _Base;
class Child extends Base {
  constructor(x) {
    note("before");
    super();
    __publicField(this, "b", this.a + "b");
    __publicField(this, "a");
    note("after");
    this.x = x;
  }
}
const child = new Child(5);
console.log(Object.keys(child).join(), child.b, child.a, child.arrow.call(null), Base.block, log.join());
class Setter {
  set v(x) {
    log.push("setter");
  }
}
class Defines extends Setter {
  constructor() {
    super(...arguments);
    __publicField(this, "v", 1);
  }
}
console.log(Object.keys(new Defines()).join(), Child.s);
