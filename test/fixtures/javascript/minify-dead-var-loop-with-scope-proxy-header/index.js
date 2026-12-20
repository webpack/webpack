var trace = [];
function record() {
    var values = [];
    for (var index = 0; index < arguments.length; index++) {
        var value = arguments[index];
        values.push(typeof value === "object" ? JSON.stringify(value) : String(value));
    }
    trace.push(values.join("|"));
}
function header() {
    trace.push("header");
    return [1, 2];
}
var scope = {};
Object.defineProperty(scope, "se", {
    configurable: true,
    get: function () { trace.push("scope:get"); return "scope"; },
    set: function (value) { trace.push("scope:set:" + JSON.stringify(value)); }
});
scope = new Proxy(scope, {
    has: function (target, key) { trace.push("has:" + String(key)); return Reflect.has(target, key); },
    get: function (target, key, receiver) { trace.push("get:" + String(key)); return Reflect.get(target, key, receiver); },
    set: function (target, key, value, receiver) { trace.push("set:" + String(key)); return Reflect.set(target, key, value, receiver); }
});
header = new Proxy(header, {
    apply: function (target, receiver, args) {
        trace.push("header:apply");
        return Reflect.apply(target, receiver, args);
    }
});
function f(scope){with(scope){for(var se=header();false;){var a=0}}return[a,se]}
var observedError;
try {
record(JSON.stringify(f(scope)));
} catch (error) {
    observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));
