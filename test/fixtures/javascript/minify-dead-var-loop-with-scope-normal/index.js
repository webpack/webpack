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
