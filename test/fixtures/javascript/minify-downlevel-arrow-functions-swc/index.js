// _shared/downlevel/arrow-functions.js compiled by swc 1.15.47, target es5.
function _class_call_check(instance, Constructor) {
    if (!(instance instanceof Constructor)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(target, props) {
    for(var i = 0; i < props.length; i++){
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
    }
}
function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
}
var Counter = /*#__PURE__*/ function() {
    "use strict";
    function Counter() {
        _class_call_check(this, Counter);
        this.n = 1;
    }
    _create_class(Counter, [
        {
            key: "read",
            value: function read() {
                var _this = this;
                return [
                    1,
                    2
                ].map(function(x) {
                    return x + _this.n;
                });
            }
        },
        {
            key: "later",
            value: function later() {
                var _this = this;
                return function() {
                    return function() {
                        return _this.n++;
                    };
                };
            }
        }
    ]);
    return Counter;
}();
function args() {
    var _arguments = arguments;
    return function() {
        for(var _len = arguments.length, own = new Array(_len), _key = 0; _key < _len; _key++){
            own[_key] = arguments[_key];
        }
        return _arguments.length + own.length;
    }(1, 2, 3);
}
var counter = new Counter();
var later = counter.later();
later()();
console.log(counter.read(), args("a"), later()(), counter.n);
var make = function make(a) {
    var b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : a;
    return {
        a: a,
        b: b
    };
};
console.log(JSON.stringify(make(1)), function(x) {
    if (x) return "t";
}(0));
function outer() {
    var _this = this;
    return function() {
        "nested";
        return function() {
            return _this;
        }();
    }();
}
console.log(outer.call("s") == "s");
