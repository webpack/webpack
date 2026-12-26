var events = [];
function first() { events.push("first"); external = 1; }
function second() { events.push("second"); external = 2; }
external = 0;
console.log(readAfterArguments(first, second), events.join(","));
events.length = 0;
try {
	readAfterArguments(first, function () { throw new Error("second"); });
} catch (error) { console.log(error.message, events.join(",")); }
function setCallable() {
	external = function () { "use strict"; return this === undefined; };
}
console.log(callAfterArgument(setCallable));
var values = {
	[Symbol.iterator]() {
		external = 3;
		return { next() { return { done: true }; } };
	}
};
console.log(spreadArgument(values));
