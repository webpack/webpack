var trace = [];
function record() {
    var values = [];
    for (var index = 0; index < arguments.length; index++) {
        var value = arguments[index];
        values.push(typeof value === "object" ? JSON.stringify(value) : String(value));
    }
    trace.push(values.join("|"));
}
var base = new Proxy(function () {}, {
    get: function (target, key) {
        if (key === "prototype") {
            trace.push("base:prototype");
            throw Error("base");
        }
        return Reflect.get(target, key);
    }
});

var observedError;
try {
try{for(let lexical=missing;false;){var a=0}}catch(e){record(e.name)}try{for(var se=class extends base{};false;){var b=0}}catch(e){record(e.name)}record(typeof a,typeof b);
} catch (error) {
    observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));
