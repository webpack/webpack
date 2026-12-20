it("keeps loader chains on the main thread by default when experiments.threads is on", () => {
	expect(require("./a.txt")).toBe("a:main");
});

it("runs a rule with `threads: true` in a thread", () => {
	expect(require("./b.txt")).toBe("b:thread");
});
