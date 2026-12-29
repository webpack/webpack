// _shared/downlevel/template-literals.js compiled by TypeScript 5.9.3, target es5.
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var log = [];
var tag = function (strings) {
    var values = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        values[_i - 1] = arguments[_i];
    }
    log.push(Object.isFrozen(strings));
    return strings.raw.join("|") + values.join("+") + strings[0];
};
var name = "x";
var object = { toString: function () { return "string"; }, valueOf: function () { return "value"; } };
var same = function () { return (function (s) { return s; })(__makeTemplateObject(["a", ""], ["a", ""]), name); };
console.log("a".concat(1 + 1, "b").concat(name), "".concat(object), "".concat(name).concat(name), "line\n\t\"quoted\" 'single' `", tag(__makeTemplateObject(["one\n", "two", ""], ["one\\n", "two", ""]), name, 2), tag(__makeTemplateObject([""], [""])), same() === same(), log.join());
try {
    "".concat(Symbol("s"));
    console.log("none");
}
catch (error) {
    console.log(error instanceof TypeError);
}
