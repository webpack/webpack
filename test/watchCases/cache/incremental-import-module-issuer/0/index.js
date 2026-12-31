import "./wrapper";
import generated from "./generated.txt";

it("should run the loader's import", () => {
	expect(generated).toBe("run 0");
});
