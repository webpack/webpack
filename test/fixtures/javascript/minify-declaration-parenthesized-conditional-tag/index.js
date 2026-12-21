globalThis.events = [];
globalThis.pick = true;
globalThis.events.push("before");
const ignored = (
	globalThis.pick
		? function () {
				globalThis.events.push("left", arguments[0].raw[0]);
			}
		: function () {
				globalThis.events.push("right", arguments[0].raw[0]);
			}
)`raw`;
console.log(globalThis.events.join("|"));
