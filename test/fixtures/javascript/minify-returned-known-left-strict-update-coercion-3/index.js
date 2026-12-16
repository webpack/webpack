"use strict";
var trace = [], out = {};
function serial(value) { return typeof value + ":" + String(value); }
var value = {};
Object.defineProperty(value, "valueOf", {
    get: function () {
        trace.push("get:valueOf");
        throw Error("getter");
        return function () {
            trace.push("call:valueOf");
            return 3;
        };
    }
});
Object.defineProperty(globalThis, "right", {
    configurable: true,
    get: function () {
        trace.push("get:right");
        return value;
    }
});
function f(b){var a=5;return a+=--b}out.f=f;
var result, error;
try { result = out["f"](value); }
catch (caught) { error = caught.name + ":" + caught.message; }
var observation = { trace: trace, result: serial(result) };
if (error !== undefined) observation.error = error;
if (out.capture) observation.captured = serial(out.capture());
if ("seen" in out) observation.seen = serial(out.seen);
if (out.error !== undefined) observation.tdzError = out.error;
console.log(JSON.stringify(observation));
