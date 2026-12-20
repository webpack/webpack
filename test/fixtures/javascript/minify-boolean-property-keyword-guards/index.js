let events = [];
globalThis.nonmatching = { right: true, false: 1, true: false };
globalThis.computed = {
	["true"]: true,
	[(events.push("key"), "false")]: false
};
globalThis.methods = { get true() { return true; }, false() { return false; } };
console.log(nonmatching.right, nonmatching.false, nonmatching.true);
console.log(computed.true, computed.false, events.join(","));
console.log(methods.true, methods.false());
