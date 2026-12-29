// _shared/downlevel/catch-and-literals.js compiled by TypeScript 5.9.3, target es5.
var log = [];
var attempt = function (run) { try {
    return run();
}
catch (_a) {
    return "caught";
}
finally {
    log.push("f");
} };
console.log(attempt(function () { throw 1; }), attempt(function () { return 2; }), 5, 15, 1000, "a", 65535);
var i = 3;
do {
    try {
        if (i === 2)
            continue;
        log.push(i);
    }
    catch (_a) { }
} while (--i);
console.log(log.join());
var typed = function (x) { return typeof x === "symbol" ? "symbol" : typeof x; };
console.log(typed(Symbol()), typed(null));
