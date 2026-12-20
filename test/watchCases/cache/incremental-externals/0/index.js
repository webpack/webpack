import path from "path";
import { value } from "./value";

it("should keep the external modules", () => {
	expect(value).toBe(Number(WATCH_STEP) + 1);
	expect(typeof path.join).toBe("function");
});
