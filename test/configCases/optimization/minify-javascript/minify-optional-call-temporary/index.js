function notifyTemporary(target) {
	var _a;
	(_a = target.callback) === null || _a === void 0
		? void 0
		: _a.call(target, "sent");
}

function pickTemporary(source) {
	var _a;
	return (_a = source.value) !== null && _a !== void 0 ? _a : "none";
}

function pickLiteral() {
	var _b;
	return (_b = "") !== null && _b !== void 0 ? _b : "none";
}

it("should call an optional callback a temporary held, as a statement", () => {
	const log = [];
	notifyTemporary({
		callback(message) {
			log.push(this.name, message);
		},
		name: "target"
	});
	notifyTemporary({});
	expect(log).toEqual(["target", "sent"]);
});

it("should take the value a temporary held unless nullish", () => {
	expect(pickTemporary({ value: 0 })).toBe(0);
	expect(pickTemporary({ value: null })).toBe("none");
	expect(pickTemporary({})).toBe("none");
});

it("should keep a temporary whose null check folds", () => {
	expect(pickLiteral()).toBe("");
});
