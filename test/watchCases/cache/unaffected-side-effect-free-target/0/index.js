import "./importer";
import { value } from "./target";

it("should render a side effect import of a target that turns side-effect-free", () => {
	expect(value).toBe(42);
});
