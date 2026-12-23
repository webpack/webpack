import "./init.js";
import { state } from "./state.js";

it("should keep destructuring pattern side effects", () => {
	expect(state.port).toBe(8080);
	expect(state.key).toBe("computed");
	expect(state.array).toBe(8081);
});
