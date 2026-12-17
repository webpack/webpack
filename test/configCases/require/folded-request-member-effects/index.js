require("./created");

it("should preserve a bare folded require request", () => {
	let calls = 0;
	/** @returns {boolean} false after recording the request */
	const bump = () => { calls++; return false; };
	const mod = require(((bump() || true) ? "./a" : "./missing") + ".js");
	expect(mod.value).toBe("a");
	expect(calls).toBe(1);
});

it("should preserve a folded require request before property access", () => {
	let calls = 0;
	/** @returns {boolean} false after recording the request */
	const bump = () => { calls++; return false; };
	expect(require(((bump() || true) ? "./a" : "./missing") + ".js").value).toBe("a");
	expect(calls).toBe(1);
});

it("should preserve a folded require request before a method call", () => {
	let calls = 0;
	/** @returns {boolean} false after recording the request */
	const bump = () => { calls++; return false; };
	expect(require(((bump() || true) ? "./a" : "./missing").concat(".js")).read()).toBe("a");
	expect(calls).toBe(1);
});

it("should walk a nested dependency in a folded require property access", () => {
	const side = require("./side");
	side.log.length = 0;
	expect(require(((require("./side").record() || true) ? "./a" : "./missing") + ".js").value).toBe("a");
	expect(side.log).toEqual(["side"]);
});
it("should bundle a dependency only referenced by a folded require chain", () => {
	const side = require("./side");
	side.log.length = 0;
	expect(require(((require("./nested-only").ok || true) ? "./a" : "./missing") + ".js").value).toBe("a");
	expect(side.log).toEqual(["side"]);
});

it("should preserve module.require property access and method receivers", () => {
	let calls = 0;
	/** @returns {boolean} false after recording the request */
	const bump = () => { calls++; return false; };
	expect(module.require("./" + ((bump() || true) ? "a.js" : "missing.js")).value).toBe("a");
	expect(module.require(((bump() || true) ? "./a" : "./missing").concat(".js")).read()).toBe("a");
	expect(calls).toBe(2);
});

it("should evaluate a folded request before a computed member and call arguments", () => {
	const trace = [];
	/** @returns {boolean} false after recording the request */
	const bump = () => { trace.push("request"); return false; };
	expect(require(((bump() || true) ? "./a" : "./missing") + ".js")[(trace.push("member"), "read")](trace.push("argument"))).toBe("a");
	expect(trace).toEqual(["request", "member", "argument"]);
});

it("should preserve a request that throws before a method's arguments", () => {
	const trace = [];
	const error = new Error("request failed");
	/**
	 * @returns {never} always throws
	 * @throws {Error} the request failure
	 */
	const fail = () => { trace.push("request"); throw error; };
	expect(() => require(((fail() || true) ? "./a" : "./missing") + ".js").read(trace.push("argument"))).toThrow(error);
	expect(trace).toEqual(["request"]);
});

it("should not resolve dead dependencies inside a folded require chain", () => {
	let calls = 0;
	/** @returns {boolean} false after recording the request */
	const bump = () => { calls++; return false; };
	expect(require(((bump() || true) ? "./a" : (require("./missing"), "./missing")) + ".js").read()).toBe("a");
	expect(calls).toBe(1);
});
