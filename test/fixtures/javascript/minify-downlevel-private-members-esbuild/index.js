// _shared/downlevel/private-members.js compiled by esbuild 0.27.7, target es2015.
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __pow = Math.pow;
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateIn = (member, obj) => Object(obj) !== obj ? __typeError('Cannot use the "in" operator on this value') : member.has(obj);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var __privateWrapper = (obj, member, setter, getter) => ({
  set _(value) {
    __privateSet(obj, member, value, setter);
  },
  get _() {
    return __privateGet(obj, member, getter);
  }
});
var _items, _size, _made, _Stack_instances, tail_get, tail_set, twice_fn;
const _Stack = class _Stack {
  constructor() {
    __privateAdd(this, _Stack_instances);
    __privateAdd(this, _items, []);
    __privateAdd(this, _size, 0);
    __privateWrapper(_Stack, _made)._++;
  }
  static count() {
    return __privateGet(_Stack, _made);
  }
  push(x) {
    __privateGet(this, _items).push(x);
    __privateWrapper(this, _size)._++;
    return this;
  }
  last() {
    __privateSet(this, _Stack_instances, __privateMethod(this, _Stack_instances, twice_fn).call(this, __privateGet(this, _Stack_instances, tail_get)), tail_set);
    __privateSet(this, _size, __pow(__privateGet(this, _size), 1));
    return __privateGet(this, _Stack_instances, tail_get);
  }
  has(other) {
    return __privateIn(_items, other);
  }
  peek(other) {
    var _a;
    return (_a = __privateGet(other, _items)) == null ? void 0 : _a[0];
  }
  ensure() {
    var _a;
    (_a = __privateGet(this, _items)) != null ? _a : __privateSet(this, _items, []);
    [__privateWrapper(this, _size)._] = [__privateGet(this, _items).length];
    return __privateGet(this, _size);
  }
};
_items = new WeakMap();
_size = new WeakMap();
_made = new WeakMap();
_Stack_instances = new WeakSet();
tail_get = function() {
  return __privateGet(this, _items)[__privateGet(this, _size) - 1];
};
tail_set = function(v) {
  __privateGet(this, _items)[__privateGet(this, _size) - 1] = v;
};
twice_fn = function(x) {
  return x * 2;
};
__privateAdd(_Stack, _made, 0);
let Stack = _Stack;
const stack = new Stack().push(1).push(4);
console.log(stack.last(), stack.has(stack), stack.has({}), stack.peek(stack), stack.ensure(), Stack.count());
try {
  stack.peek({});
  console.log("none");
} catch (error) {
  console.log(error instanceof TypeError);
}
console.log(Object.keys(stack).length);
