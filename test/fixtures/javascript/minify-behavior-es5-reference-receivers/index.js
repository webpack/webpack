var events = [];
var object = {
	value: 4,
	get read() {
		events.push("get");
		return function (other) {
			"use strict";
			events.push(this === object ? "object" : this === undefined ? "none" : "other");
			return other + (this ? this.value : 0);
		};
	}
};
function argument() { events.push("argument"); return 2; }
console.log(object.read(argument()));
console.log((0, object.read)(argument()));
console.log(object.read.call({ value: 8 }, argument()));
var bound = object.read.bind(object, 3);
object.value = 5;
console.log(bound(), bound.call({ value: 20 }));
console.log(events.join("|"));
