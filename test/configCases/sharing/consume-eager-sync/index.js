const createEntry = (value, eager) => ({
	get: () => (eager ? () => value : Promise.resolve(() => value)),
	from: "other",
	eager
});

let warn;

beforeEach(() => {
	warn = jest.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
	warn.mockRestore();
});

const provide = (key, versions) => {
	__webpack_share_scopes__.default = { [key]: versions };
};

const onlyNonEager = (key, version = "1.0.0") =>
	provide(key, { [version]: createEntry("non-eager", false) });

it("should use the fallback when no eager version is shared", () => {
	onlyNonEager("any");
	expect(require("any")).toBe("fallback");
	onlyNonEager("strict-version");
	expect(require("strict-version")).toBe("fallback");
	expect(warn).not.toHaveBeenCalled();

	onlyNonEager("version");
	expect(require("version")).toBe("fallback");
	expect(warn.mock.calls).toEqual([
		[
			"No satisfying version (^1.0.0) for eager consumption of shared module version found in shared scope default.\nAvailable versions: 1.0.0 from other"
		]
	]);
});

it("should explain the missing eager version when there is no fallback", () => {
	onlyNonEager("any-no-fallback");
	expect(() => require("any-no-fallback")).toThrow(
		"Shared module is not available for eager consumption"
	);
	onlyNonEager("version-no-fallback");
	expect(() => require("version-no-fallback")).toThrow(
		"No satisfying version (^1.0.0) for eager consumption of shared module version-no-fallback"
	);
	onlyNonEager("strict-version-no-fallback");
	expect(() => require("strict-version-no-fallback")).toThrow(
		"No satisfying version (^1.0.0) for eager consumption of shared module strict-version-no-fallback"
	);
});

it("should use a non-eager version in an async chunk when there is no fallback", async () => {
	onlyNonEager("any-no-fallback-async");
	const { default: value } = await import("any-no-fallback-async");
	expect(value).toBe("non-eager");
});

it("should prefer an eager version when there is no fallback", () => {
	provide("any-no-fallback", {
		"1.0.0": createEntry("eager", true),
		"2.0.0": createEntry("non-eager", false)
	});
	delete require.cache[require.resolve("any-no-fallback")];
	expect(require("any-no-fallback")).toBe("eager");
});

it("should fail when the shared module doesn't exist", () => {
	provide("other", {});
	delete require.cache[require.resolve("any-no-fallback")];
	expect(() => require("any-no-fallback")).toThrow(
		"Shared module any-no-fallback doesn't exist in shared scope default"
	);
});

it("should not load a second copy of a singleton", () => {
	for (const load of [
		() => {
			onlyNonEager("singleton");
			return require("singleton");
		},
		() => {
			onlyNonEager("singleton-version");
			return require("singleton-version");
		},
		() => {
			onlyNonEager("strict-singleton-version");
			return require("strict-singleton-version");
		}
	]) {
		expect(load).toThrow("Shared module is not available for eager consumption");
	}
	expect(warn).not.toHaveBeenCalled();
});

it("should check the version of a non-eager singleton", () => {
	onlyNonEager("singleton-version", "2.0.0");
	expect(() => require("singleton-version")).toThrow(
		"Shared module is not available for eager consumption"
	);
	expect(warn.mock.calls).toEqual([
		[
			"Unsatisfied version 2.0.0 from other of shared singleton module singleton-version (required ^1.0.0)"
		]
	]);
	onlyNonEager("strict-singleton-version", "2.0.0");
	expect(() => require("strict-singleton-version")).toThrow(
		"Unsatisfied version 2.0.0 from other of shared singleton module strict-singleton-version (required ^1.0.0)"
	);
});

it("should prefer an eager singleton over any non-eager one", () => {
	for (const [older, newer] of [
		[true, false],
		[false, true]
	]) {
		provide("singleton", {
			"1.0.0": createEntry(`older ${older}`, older),
			"1.1.0": createEntry(`newer ${newer}`, newer)
		});
		delete require.cache[require.resolve("singleton")];
		expect(require("singleton")).toBe(older ? "older true" : "newer true");
	}
});

it("should use the latest eager version", () => {
	provide("any", {
		"1.0.0": createEntry("1.0.0", true),
		"1.2.0": createEntry("1.2.0", true),
		"1.1.0": createEntry("1.1.0", true),
		"1.3.0": createEntry("1.3.0", false)
	});
	delete require.cache[require.resolve("any")];
	expect(require("any")).toBe("1.2.0");
	provide("strict-version", {
		"1.1.0": createEntry("1.1.0", true),
		"1.0.0": createEntry("1.0.0", true),
		"1.3.0": createEntry("1.3.0", false),
		"2.0.0": createEntry("2.0.0", true)
	});
	delete require.cache[require.resolve("strict-version")];
	expect(require("strict-version")).toBe("1.1.0");
});
