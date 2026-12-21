// ReactDOM 18's update queue: `case 3` falls through into `case 0`, whose
// conditional assignment must survive folding into the null-first check.
function update(tag, payload, state, flags) {
	var next = state;
	a: switch (tag) {
		case 3:
			flags.value = (flags.value & -65537) | 128;
		case 0:
			flags = payload;
			next = "function" === typeof flags ? flags.call(null, state, next) : flags;
			if (null === next || void 0 === next) break a;
			state = Object.assign({}, state, next);
			break a;
		case 2:
			state = null;
	}
	return state;
}
console.log(JSON.stringify(update(0, { a: 1 }, { b: 2 }, {})));
console.log(JSON.stringify(update(3, { a: 1 }, { b: 2 }, { value: 0 })));
console.log(JSON.stringify(update(0, function (s) { return { c: s.b }; }, { b: 2 }, {})));
console.log(JSON.stringify(update(0, null, { b: 2 }, {})));
console.log(JSON.stringify(update(2, { a: 1 }, { b: 2 }, {})));
