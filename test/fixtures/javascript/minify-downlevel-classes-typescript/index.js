// _shared/downlevel/classes.js compiled by TypeScript 5.9.3, target es5.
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
var Animal = /** @class */ (function () {
    function Animal(name) {
        this.name = name;
    }
    Object.defineProperty(Animal.prototype, "upper", {
        get: function () { return this.name.toUpperCase(); },
        set: function (v) { this.name = v; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animal.prototype, "speak", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function () { return this.name + " speaks"; }
    });
    Object.defineProperty(Animal, "create", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            return new (this.bind.apply(this, __spreadArray([void 0], __read(args), false)))();
        }
    });
    Object.defineProperty(Animal.prototype, "comp" + 1, {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function () { return 1; }
    });
    Object.defineProperty(Animal.prototype, "toString", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function () { return "animal"; }
    });
    return Animal;
}());
var Dog = /** @class */ (function (_super) {
    __extends(Dog, _super);
    function Dog(name) {
        var _newTarget = this.constructor;
        var _this = _super.call(this, name || "dog") || this;
        _this.kind = _newTarget === Dog;
        return _this;
    }
    Object.defineProperty(Dog.prototype, "speak", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function () { return _super.prototype.speak.call(this) + "!"; }
    });
    Object.defineProperty(Dog, "create", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function () { var made = _super.create.call(this, "made"); return made; }
    });
    return Dog;
}(Animal));
var dog = new Dog();
console.log(dog.speak(), dog.upper, dog.kind, Dog.create().name, dog.comp1(), String(dog), dog instanceof Animal, Object.keys(dog).join());
var Errors = /** @class */ (function (_super) {
    __extends(Errors, _super);
    function Errors(m) {
        var _this = _super.call(this, m) || this;
        _this.extra = 1;
        return _this;
    }
    return Errors;
}(Error));
var error = new Errors("m");
console.log(error instanceof Errors, error.message, error.extra);
var Odd = /** @class */ (function (_super) {
    __extends(Odd, _super);
    function Odd() {
        var _this = this;
        return Object.create(null);
    }
    return Odd;
}(Animal));
console.log(new Odd().name);
try {
    Animal();
    console.log("called");
}
catch (e) {
    console.log(e instanceof TypeError);
}
var Named = /** @class */ (function () {
    function Inner() {
    }
    Object.defineProperty(Inner.prototype, "self", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function () { return Inner === Named; }
    });
    return Inner;
}());
console.log(new Named().self());
