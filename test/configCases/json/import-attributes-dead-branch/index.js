import { enabled, live } from "./flags.js";

it("warns only for a guarded import() that stays in the output", async () => {
	if (enabled) {
		await import("./data.json?dead", { with: { type: "dead" } });
	}
	if (live) {
		const data = await import("./data.json?live", { with: { type: "live" } });
		expect(data.default).toEqual({ a: 1 });
	}
});
