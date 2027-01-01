import { value } from "http://localhost:9994/resolve.js";
import { value as defaultPortValue } from "http://default-port.test/resolve.js";

it("should fetch a plain http url through the proxy", () => {
	expect(value).toBe(42);
});

it("should name the default port of a url without one to the proxy", () => {
	expect(defaultPortValue).toBe(42);
});
