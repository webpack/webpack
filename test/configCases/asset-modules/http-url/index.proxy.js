import { value } from "http://localhost:9994/resolve.js";

it("should fetch a plain http url through the proxy", () => {
	expect(value).toBe(42);
});
