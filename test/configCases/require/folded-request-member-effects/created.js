import { createRequire } from "module";

it("should keep a created require's directory when its chained request has effects", () => {
	const createdRequire = createRequire(new URL("./sub/index.js", import.meta.url));
	let calls = 0;
	/** @returns {boolean} false after recording the request */
	const bump = () => { calls++; return false; };
	expect(createdRequire(((bump() || true) ? "./a" : "./missing") + ".js").value).toBe("sub-a");
	expect(createdRequire(((bump() || true) ? "./a" : "./missing").concat(".js")).read()).toBe("sub-a");
	expect(calls).toBe(2);
	const side = createdRequire("./side");
	side.log.length = 0;
	expect(createdRequire(((createdRequire("./side").record() || true) ? "./a" : "./missing") + ".js").value).toBe("sub-a");
	expect(side.log).toEqual(["side"]);
});
