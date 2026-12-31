import { format, label } from "./format";

it("should read the exports of the current step", () => {
	expect(label).toBe(`label ${WATCH_STEP}`);
	expect(format).toBe({ 0: "format 0", 2: "format 2" }[WATCH_STEP]);
});

it("should drop what only an unused export reads", () => {
	expect(
		Object.keys(__webpack_modules__).some((id) => /unused\.js$/.test(id))
	).toBe(false);
});
