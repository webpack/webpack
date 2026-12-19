var events = [];
var value = { valueOf: function () { events.push("number"); return 7; } };
var bridge = {
    get step() {
        events.push("get");
        return function (input) { events.push("call"); return +input; };
    }
};
function finish(input) { events.push(typeof input); return 11; }
function ordered(b, d, e) {
    var first = b;
    var ignored = d.step(first);
    var second = b;
    var ignoredAgain = d.step(second);
    var result = e(result);
    return result;
}
console.log(ordered(value, bridge, finish));
function reflected(b, d, e) {
    eval("");
    var first = b;
    var ignored = d.step(first);
    var second = b;
    var ignoredAgain = d.step(second);
    var result = e(result);
    return [first === b, ignored, second === b, ignoredAgain, result].join(",");
}
console.log(reflected(value, bridge, finish));
function blockScope(d) {
    let local = 5;
    {
        let local = 2;
        var first = local;
        var ignored = d.step(first);
        var second = local;
        var ignoredAgain = d.step(second);
    }
    return local;
}
console.log(blockScope(bridge));
console.log(events.join("|"));
