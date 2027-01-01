import { value } from "http://login.test/resolve.js";

it("should send the login of the proxy url to the proxy", () => {
	expect(value).toBe(42);
});
