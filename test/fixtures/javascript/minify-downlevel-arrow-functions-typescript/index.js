// _shared/downlevel/arrow-functions.js compiled by TypeScript 5.9.3, target es5.
var Counter = /** @class */ (function () {
    function Counter() {
        this.n = 1;
    }
    Object.defineProperty(Counter.prototype, "read", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function () {
            var _this = this;
            return [1, 2].map(function (x) { return x + _this.n; });
        }
    });
    Object.defineProperty(Counter.prototype, "later", {
        enumerable: false,
        configurable: true,
        writable: true,
        value: function () {
            var _this = this;
            return function () { return function () { return _this.n++; }; };
        }
    });
    return Counter;
}());
function args() { return (function () {
    var own = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        own[_i] = arguments[_i];
    }
    return arguments.length + own.length;
})(1, 2, 3); }
var counter = new Counter();
var later = counter.later();
later()();
console.log(counter.read(), args("a"), later()(), counter.n);
var make = function (a, b) {
    if (b === void 0) { b = a; }
    return ({ a: a, b: b });
};
console.log(JSON.stringify(make(1)), (function (x) { if (x)
    return "t"; })(0));
function outer() {
    var _this = this;
    return (function () {
        "nested";
        return (function () { return _this; })();
    })();
}
console.log(outer.call("s") == "s");
