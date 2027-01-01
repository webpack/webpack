import generated from "./generated.txt";
import { other } from "./other";
import { value } from "./value";

it("should run a barrel while other importers request more from it", () => {
	expect(generated).toBe("run a");
	expect(value).toBe("b deep");
	expect(other).toBe("c");
});
