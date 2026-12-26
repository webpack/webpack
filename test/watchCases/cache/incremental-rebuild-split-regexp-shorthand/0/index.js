it("should place the module where the split's test puts it", () =>
	import("./m").then(({ m }) => {
		expect(m).toBe(WATCH_STEP === "0" ? "SPLIT_ME" : "KEEP_ALL");
		const split = STATS_JSON.chunks.some(
			(chunk) => chunk.names.indexOf("marked") >= 0
		);
		expect(split).toBe(WATCH_STEP === "0");
	}));
