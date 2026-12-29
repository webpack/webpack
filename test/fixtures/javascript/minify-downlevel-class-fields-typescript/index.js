// _shared/downlevel/class-fields.js compiled by TypeScript 5.9.3, target es5.
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var log = [];
var note = function (x) { log.push(x); return x; };
var Base = /** @class */ (function () {
    function Base() {
        var _this = this;
        Object.defineProperty(this, "a", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: note("a")
        });
        Object.defineProperty(this, _b, {
            enumerable: true,
            configurable: true,
            writable: true,
            value: 1
        });
        Object.defineProperty(this, "arrow", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: function () { return _this.a; }
        });
    }
    var _a, _b;
    _a = Base, _b = note("key");
    Object.defineProperty(Base, "s", {
        enumerable: true,
        configurable: true,
        writable: true,
        value: note("static")
    });
    (function () {
        _a.block = _a.s + "block";
        note("block");
    })();
    return Base;
}());
var Child = /** @class */ (function (_super) {
    __extends(Child, _super);
    function Child(x) {
        var _this = this;
        note("before");
        _this = _super.call(this) || this;
        Object.defineProperty(_this, "b", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: _this.a + "b"
        });
        Object.defineProperty(_this, "a", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: undefined
        });
        note("after");
        _this.x = x;
        return _this;
    }
    return Child;
}(Base));
var child = new Child(5);
console.log(Object.keys(child).join(), child.b, child.a, child.arrow.call(null), Base.block, log.join());
var Setter = /** @class */ (function () {
    function Setter() {
    }
    Object.defineProperty(Setter.prototype, "v", {
        set: function (x) { log.push("setter"); },
        enumerable: false,
        configurable: true
    });
    return Setter;
}());
var Defines = /** @class */ (function (_super) {
    __extends(Defines, _super);
    function Defines() {
        var _this = _super.apply(this, __spreadArray([], __read(arguments), false)) || this;
        Object.defineProperty(_this, "v", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: 1
        });
        return _this;
    }
    return Defines;
}(Setter));
console.log(Object.keys(new Defines()).join(), Child.s);
