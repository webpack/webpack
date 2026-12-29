// _shared/downlevel/template-literals.js compiled by swc 1.15.47, target es5.
function _instanceof(left, right) {
    "@swc/helpers - instanceof";
    if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) {
        return !!right[Symbol.hasInstance](left);
    } else return left instanceof right;
}
function _tagged_template_literal(strings, raw) {
    if (!raw) raw = strings.slice(0);
    return Object.freeze(Object.defineProperties(strings, {
        raw: {
            value: Object.freeze(raw)
        }
    }));
}
function _templateObject() {
    var data = _tagged_template_literal([
        "a",
        ""
    ]);
    _templateObject = function _templateObject() {
        return data;
    };
    return data;
}
function _templateObject1() {
    var data = _tagged_template_literal([
        "one\n",
        "two",
        ""
    ], [
        "one\\n",
        "two",
        ""
    ]);
    _templateObject1 = function _templateObject() {
        return data;
    };
    return data;
}
function _templateObject2() {
    var data = _tagged_template_literal([
        ""
    ]);
    _templateObject2 = function _templateObject() {
        return data;
    };
    return data;
}
var log = [];
var tag = function tag(strings) {
    for(var _len = arguments.length, values = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        values[_key - 1] = arguments[_key];
    }
    log.push(Object.isFrozen(strings));
    return strings.raw.join("|") + values.join("+") + strings[0];
};
var name = "x";
var object = {
    toString: function toString() {
        return "string";
    },
    valueOf: function valueOf() {
        return "value";
    }
};
var same = function same() {
    return function(s) {
        return s;
    }(_templateObject(), name);
};
console.log("a".concat(1 + 1, "b").concat(name), "".concat(object), "".concat(name).concat(name), "line\n	\"quoted\" 'single' `", tag(_templateObject1(), name, 2), tag(_templateObject2()), same() === same(), log.join());
try {
    "".concat(Symbol("s"));
    console.log("none");
} catch (error) {
    console.log(_instanceof(error, TypeError));
}
