// _shared/downlevel/private-members.js compiled by TypeScript 5.9.3, target es5.
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldIn = (this && this.__classPrivateFieldIn) || function(state, receiver) {
    if (receiver === null || (typeof receiver !== "object" && typeof receiver !== "function")) throw new TypeError("Cannot use 'in' operator on non-object");
    return typeof state === "function" ? receiver === state : state.has(receiver);
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var Stack = /** @class */ (function () {
    function Stack() {
        var _b, _c;
        _Stack_instances.add(this);
        _Stack_items.set(this, []);
        _Stack_size.set(this, 0);
        __classPrivateFieldSet(_b = _a, _a, (_c = __classPrivateFieldGet(_b, _a, "f", _Stack_made), _c++, _c), "f", _Stack_made);
    }
    Object.defineProperty(Stack, "count", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function () { return __classPrivateFieldGet(_a, _a, "f", _Stack_made); }
    });
    Object.defineProperty(Stack.prototype, "push", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function (x) { var _b; __classPrivateFieldGet(this, _Stack_items, "f").push(x); __classPrivateFieldSet(this, _Stack_size, (_b = __classPrivateFieldGet(this, _Stack_size, "f"), _b++, _b), "f"); return this; }
    });
    Object.defineProperty(Stack.prototype, "last", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function () { __classPrivateFieldSet(this, _Stack_instances, __classPrivateFieldGet(this, _Stack_instances, "m", _Stack_twice).call(this, __classPrivateFieldGet(this, _Stack_instances, "a", _Stack_tail_get)), "a", _Stack_tail_set); __classPrivateFieldSet(this, _Stack_size, Math.pow(__classPrivateFieldGet(this, _Stack_size, "f"), 1), "f"); return __classPrivateFieldGet(this, _Stack_instances, "a", _Stack_tail_get); }
    });
    Object.defineProperty(Stack.prototype, "has", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function (other) { return __classPrivateFieldIn(_Stack_items, other); }
    });
    Object.defineProperty(Stack.prototype, "peek", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function (other) { var _b; return (_b = __classPrivateFieldGet(other, _Stack_items, "f")) === null || _b === void 0 ? void 0 : _b[0]; }
    });
    Object.defineProperty(Stack.prototype, "ensure", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function () {
            var _b;
            var _c;
            var _d;
            __classPrivateFieldSet(this, _Stack_items, (_c = __classPrivateFieldGet(this, _Stack_items, "f")) !== null && _c !== void 0 ? _c : [], "f");
            _d = this, _b = __read([__classPrivateFieldGet(this, _Stack_items, "f").length], 1), ({ set value(_b) { __classPrivateFieldSet(_d, _Stack_size, _b, "f"); } }).value = _b[0];
            return __classPrivateFieldGet(this, _Stack_size, "f");
        }
    });
    var _Stack_instances, _a, _Stack_items, _Stack_size, _Stack_made, _Stack_tail_get, _Stack_tail_set, _Stack_twice;
    _a = Stack, _Stack_items = new WeakMap(), _Stack_size = new WeakMap(), _Stack_instances = new WeakSet(), _Stack_tail_get = function _Stack_tail_get() { return __classPrivateFieldGet(this, _Stack_items, "f")[__classPrivateFieldGet(this, _Stack_size, "f") - 1]; }, _Stack_tail_set = function _Stack_tail_set(v) { __classPrivateFieldGet(this, _Stack_items, "f")[__classPrivateFieldGet(this, _Stack_size, "f") - 1] = v; }, _Stack_twice = function _Stack_twice(x) { return x * 2; };
    _Stack_made = { value: 0 };
    return Stack;
}());
var stack = new Stack().push(1).push(4);
console.log(stack.last(), stack.has(stack), stack.has({}), stack.peek(stack), stack.ensure(), Stack.count());
try {
    stack.peek({});
    console.log("none");
}
catch (error) {
    console.log(error instanceof TypeError);
}
console.log(Object.keys(stack).length);
