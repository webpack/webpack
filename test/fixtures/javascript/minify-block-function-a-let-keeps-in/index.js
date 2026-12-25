// A sloppy block's function stays in its block where a `let`, a `catch` pattern or
// a class around it has its name; that name prints as long as the function's does.
globalThis.held = "global";
const log = [];
const note = (value) => log.push(String(value));
function inSwitch(kind) {
	{
		let held = 4;
		switch (kind) {
			case 1:
				function held() {
					return 7;
				}
				note(held());
		}
	}
	note(held);
}
function inBlock(kind) {
	{
		const held = kind;
		note(held);
		{
			function held() {
				return 8;
			}
			note(held() + held());
		}
	}
	note(typeof held);
}
function inLoop(list) {
	for (const held of list) {
		{
			note(held() + held());
			function held() {
				return 9;
			}
		}
	}
	note(held);
}
function inCatch(kind) {
	try {
		throw { held: 5 };
	} catch ({ held }) {
		switch (kind) {
			case 1:
				function held() {
					return 6;
				}
				note(held());
		}
	}
	note(held);
}
for (const kind of [1, 2]) {
	inSwitch(kind);
	inBlock(kind);
	inLoop([kind]);
	inCatch(kind);
}
console.log(log.join());
