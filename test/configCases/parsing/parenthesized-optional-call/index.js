import client from "./client.cjs";
import { client as esmClient, nullClient, suffix } from "./module";

it("should preserve the receiver of a parenthesized optional call", () => {
	expect((client?.getUrl)?.()).toBe("https://api.example.com");
	expect((client?.["getUrl"])?.()).toBe("https://api.example.com");
	expect((esmClient?.getUrl)?.()).toBe("https://api.example.com");
});

it("should walk imported arguments of a parenthesized optional call", () => {
	expect((client?.getUrl)?.(suffix)).toBe("https://api.example.com/v1");
});

it("should skip arguments when the receiver or method is missing", () => {
	let evaluations = 0;
	expect((nullClient?.getUrl)?.(evaluations++)).toBeUndefined();
	expect((client?.missing)?.(evaluations++)).toBeUndefined();
	expect(evaluations).toBe(0);
});
