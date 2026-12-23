import value from "./value";
import load from "./load";

it("should report the import that does not resolve", () => {
	expect(value).toBe(WATCH_STEP);
	switch (WATCH_STEP) {
		case "0":
		case "1":
			expect(load).toThrow(/Cannot find module/);
			break;
		case "4":
		case "5":
			expect(load).toThrow(/Module parse failed/);
			break;
		default:
			expect(load()).toBe("later");
	}
});
