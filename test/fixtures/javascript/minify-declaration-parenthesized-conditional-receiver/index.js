globalThis.events = [];
globalThis.pick = true;
globalThis.events.push("before");
const ignored = (
	globalThis.pick
		? {
				score: 1,
				run() {
					globalThis.events.push(this.score);
				}
			}
		: {
				score: 2,
				run() {
					globalThis.events.push(this.score);
				}
			}
).run();
console.log(globalThis.events.join("|"));
