import update from "../../update.esm.js";

export {
	plain,
	named,
	left,
	right,
	looped,
	each,
	start,
	stale,
	Url,
	Shape,
	swap
} from "./forms.js";

import.meta.webpackHot.accept(["./forms.js"]);

it("should keep every form of exported binding live across a hot update", (done) => {
	import(/* webpackIgnore: true */ "./main.mjs").then((library) => {
		expect([library.plain, library.named()]).toEqual([undefined, 1]);
		// a minimized build drops the name only the binding gives a function
		if (!process.env.WEBPACK_TEST_MINIMIZE) {
			expect(library.named.name).toBe("named");
		}
		expect([library.left, library.right]).toEqual(["L", "R"]);
		expect([library.looped, library.each, library.start]).toEqual([2, "b", 7]);
		const { Shape } = library;
		library.swap();
		expect([library.plain, library.left, library.right]).toEqual([
			"set",
			"R",
			"L"
		]);
		const Square = library.Shape;
		expect(Square).not.toBe(Shape);
		// a minimized build mangles class names
		if (!process.env.WEBPACK_TEST_MINIMIZE) {
			expect(Square.name).toBe("Square");
		}
		expect(library.Url).toBe(URL);
		expect(library.stale).toBe("set");
		NEXT(
			update(done, true, () => {
				expect([library.plain, library.named()]).toEqual(["fresh", 2]);
				if (!process.env.WEBPACK_TEST_MINIMIZE) {
					expect(library.named.name).toBe("named");
				}
				expect([library.left, library.right]).toEqual(["l", "r"]);
				expect([library.looped, library.each, library.start]).toEqual([
					3,
					"c",
					8
				]);
				expect([Shape, Square]).not.toContain(library.Shape);
				if (!process.env.WEBPACK_TEST_MINIMIZE) {
					expect(library.Shape.name).toBe("Shape");
				}
				expect(library.stale).toBe(undefined);
				done();
			})
		);
	}, done);
});
