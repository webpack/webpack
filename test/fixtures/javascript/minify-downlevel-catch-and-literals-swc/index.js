// _shared/downlevel/catch-and-literals.js compiled by swc 1.15.47, target es5.
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
var log = [];
var attempt = function attempt(run) {
    try {
        return run();
    } catch (unused) {
        return "caught";
    } finally{
        log.push("f");
    }
};
console.log(attempt(function() {
    throw 1;
}), attempt(function() {
    return 2;
}), 5, 15, 1000, "a", 0xffff);
var i = 3;
do {
    try {
        if (i === 2) continue;
        log.push(i);
    } catch (unused) {}
}while (--i);
console.log(log.join());
var typed = function typed(x) {
    return (typeof x === "undefined" ? "undefined" : _type_of(x)) === "symbol" ? "symbol" : typeof x === "undefined" ? "undefined" : _type_of(x);
};
console.log(typed(Symbol()), typed(null));
