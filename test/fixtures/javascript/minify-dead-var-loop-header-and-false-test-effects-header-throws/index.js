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
    throw Error("head");
}
function test() { trace.push("test"); }
function update() { trace.push("UPDATE"); }
function body() { trace.push("BODY"); }

var observedError;
try {
for(var se=header();(test(),false);update()){var a=body()}record(typeof a,se.join(","));
} catch (error) {
    observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));
