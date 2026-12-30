import { settings } from "./lib.cjs";

it("should allow missing keys on JSON objects re-exported by CommonJS", () => {
	expect(settings.host).toBeUndefined();
	expect(settings.host || "localhost").toBe("localhost");
	expect(settings.port).toBe(80);
});
