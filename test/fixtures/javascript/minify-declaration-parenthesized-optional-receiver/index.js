globalThis.events = [];
globalThis.pick = true;
globalThis.events.push("before");
const ignored = (
	globalThis.pick
		? {
				flag: "selected",
				run() {
					globalThis.events.push(this.flag);
				}
			}
		: null
)?.run();
console.log(globalThis.events.join("|"));
