import { format, label } from "./format";

it("should read the exports of the current step", () => {
	expect(label).toBe(`label ${WATCH_STEP}`);
	expect(format).toBe(WATCH_STEP % 2 === 0 ? "format" : undefined);
});

it("should drop what only an unused export reads", () => {
	expect(
		Object.keys(__webpack_modules__).some((id) => /unused\.js$/.test(id))
	).toBe(false);
});
