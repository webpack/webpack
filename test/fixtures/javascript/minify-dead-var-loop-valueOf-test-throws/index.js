var trace = [];
function record() {
    var values = [];
    for (var index = 0; index < arguments.length; index++) {
        var value = arguments[index];
        values.push(typeof value === "object" ? JSON.stringify(value) : String(value));
    }
    trace.push(values.join("|"));
}
var probe = {
    valueOf: function () {
        trace.push("valueOf");
        throw Error("coerce");
    }
};

var observedError;
try {
for(var se=1;(probe<0)&&false;){var a=0}record(typeof a,se);
} catch (error) {
    observedError = error.name + ":" + error.message;
}
var observation = { trace: trace };
if (observedError !== undefined) observation.error = observedError;
console.log(JSON.stringify(observation));
