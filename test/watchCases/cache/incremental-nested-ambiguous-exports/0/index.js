import * as namespace from "./outer";

it("should preserve ambiguity from an unchanged nested barrel", () => {
	expect(Object.assign({}, namespace)).toEqual({ step: Number(WATCH_STEP) });
});
