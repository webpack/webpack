it("preserves property descriptors on the main-thread retry", () => {
	expect(require("./descriptor.txt")).toEqual({
		thread: false,
		existed: false,
		descriptor: { value: 42, writable: false, enumerable: false, configurable: true }
	});
});

it("preserves circular values on the main-thread retry", () => {
	expect(require("./cycle.txt")).toEqual({ thread: false, circular: true });
});

it("preserves symbol values on the main-thread retry", () => {
	expect(require("./symbol.txt")).toEqual({ thread: false, type: "symbol" });
});
