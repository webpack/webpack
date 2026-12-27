import { optional } from "./barrel";

it("should run the barrel once no star re-export provides the name", () => {
	expect(optional).toBe(
		{ 0: "first", 1: undefined, 2: "second" }[WATCH_STEP]
	);
	expect(
		Object.keys(__webpack_modules__).some((id) => /helper\.js$/.test(id))
	).toBe(WATCH_STEP === "1");
});
