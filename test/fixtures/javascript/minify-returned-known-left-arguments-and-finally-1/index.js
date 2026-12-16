var trace = [], out = {};
function serial(value) { return typeof value + ":" + String(value); }
var value = 2;
Object.defineProperty(globalThis, "right", {
    configurable: true,
    get: function () {
        trace.push("get:right");
        return value;
    }
});
function args(b){var a=5;arguments[0]=3;return a+=b}function fin(b){var a=5;try{return a+=b}finally{out.seen=a}}out.args=args;out.fin=fin;
var result, error;
try { result = out["args"](value); }
catch (caught) { error = caught.name + ":" + caught.message; }
var observation = { trace: trace, result: serial(result) };
if (error !== undefined) observation.error = error;
if (out.capture) observation.captured = serial(out.capture());
if ("seen" in out) observation.seen = serial(out.seen);
if (out.error !== undefined) observation.tdzError = out.error;
console.log(JSON.stringify(observation));
