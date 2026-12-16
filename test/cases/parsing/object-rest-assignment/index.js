import cjs from "./cjs";
import { box, dynamicKey } from "./esm";
import { run } from "./self-exports";

it("should walk member targets in object rest assignments", () => {
	let first;
	({ a: first, ...cjs.target } = { a: 1, b: 2, c: 3 });
	expect(first).toBe(1);
	expect(cjs.target).toEqual({ b: 2, c: 3 });

	({ inner: { ...cjs.nested } } = { inner: { x: 10, y: 20 } });
	expect(cjs.nested).toEqual({ x: 10, y: 20 });

	for ({ ...cjs.loop } of [{ k: 1 }, { k: 2 }]) {
		// iterate
	}
	expect(cjs.loop).toEqual({ k: 2 });

	({ ...box.rest } = { p: 1, q: 2 });
	expect(box.rest).toEqual({ p: 1, q: 2 });

	[{ ...box.rest }] = [{ m: 7 }];
	expect(box.rest).toEqual({ m: 7 });

	const out = {};
	({ ...out[dynamicKey] } = { r: 3 });
	expect(out.rest).toEqual({ r: 3 });

	expect(run()).toEqual({ skipped: 1, rest: { b: 2 } });

	const { target, ...remaining } = cjs;
	expect(target).toEqual({ b: 2, c: 3 });
	expect(remaining).toEqual({
		nested: { x: 10, y: 20 },
		loop: { k: 2 }
	});
});
