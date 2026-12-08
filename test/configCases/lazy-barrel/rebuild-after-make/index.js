import { a } from "./barrel";
import "./consumer";

it("should keep the re-export of a barrel rebuilt after make", () => {
	expect(a).toBe("a");
});
