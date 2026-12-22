import value from "./changing";

it("should keep the ids of chunks whose block has no request", async () => {
	expect(value).toBe(WATCH_STEP);

	const { default: shared } = await import("shared");
	expect(shared).toBe("shared");

	const load = (name) => import(/* webpackMode: "lazy-once" */ `./modules/${name}`);
	expect((await load("a")).default).toBe("a");

	const ids = {};
	for (const chunk of STATS_JSON.chunks) {
		for (const { name } of chunk.modules) ids[name] = chunk.id;
	}
	const found = [ids["./provided.js"], ids["./fallback.js"], ids["./modules/a.js"]];
	expect(new Set(found).size).toBe(3);
	expect(found.every((id) => typeof id === "number")).toBe(true);

	if (WATCH_STEP === "0") STATE.ids = found;
	expect(found).toEqual(STATE.ids);
});
