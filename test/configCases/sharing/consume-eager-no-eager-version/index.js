let warnings = [];
let warnSpy;

beforeEach(() => {
	warnings = [];
	warnSpy = jest.spyOn(console, "warn").mockImplementation((msg) => {
		warnings.push(msg);
	});
});

afterEach(() => {
	warnSpy.mockRestore();
});

const createNonEagerScope = (key) => ({
	[key]: {
		"1.0.0": {
			get: () => Promise.resolve(() => "remote-non-eager"),
			from: "remote-app",
			eager: false
		}
	}
});

it("should fall back for eager load when only non-eager versions exist", async () => {
	__webpack_share_scopes__.default = createNonEagerScope("eagerLoad");
	const mod = await import("eagerLoad");
	expect(mod.default).toBe("local-fallback");
});

it("should fall back for eager loadVersion when only non-eager versions exist", async () => {
	__webpack_share_scopes__.default = createNonEagerScope("eagerLoadVersion");
	const mod = await import("eagerLoadVersion");
	expect(mod.default).toBe("local-fallback");
	expect(warnings.some((w) => w.includes("for eager consumption"))).toBe(true);
});

it("should fall back for eager loadStrictVersion when only non-eager versions exist", async () => {
	__webpack_share_scopes__.default = createNonEagerScope(
		"eagerLoadStrictVersion"
	);
	const mod = await import("eagerLoadStrictVersion");
	expect(mod.default).toBe("local-fallback");
});

it("should fall back for eager loadSingleton when only non-eager versions exist", async () => {
	__webpack_share_scopes__.default = createNonEagerScope("eagerLoadSingleton");
	const mod = await import("eagerLoadSingleton");
	expect(mod.default).toBe("local-fallback");
});

it("should fall back for eager loadSingletonVersion when only non-eager versions exist", async () => {
	__webpack_share_scopes__.default = createNonEagerScope(
		"eagerLoadSingletonVersion"
	);
	const mod = await import("eagerLoadSingletonVersion");
	expect(mod.default).toBe("local-fallback");
});

it("should fall back for eager loadStrictSingletonVersion when only non-eager versions exist", async () => {
	__webpack_share_scopes__.default = createNonEagerScope(
		"eagerLoadStrictSingletonVersion"
	);
	const mod = await import("eagerLoadStrictSingletonVersion");
	expect(mod.default).toBe("local-fallback");
});
