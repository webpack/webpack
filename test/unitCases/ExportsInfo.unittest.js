"use strict";

const ExportsInfo = require("../../lib/graph/ExportsInfo");
const { InlinedValue } = require("../../lib/optimize/InlineExports");
const createHash = require("../../lib/util/createHash");

/** @typedef {import("../../lib/graph/Dependency")} Dependency */
/** @typedef {import("../../lib/graph/ModuleGraphConnection")} ModuleGraphConnection */

const { ExportInfo, UsageState } = ExportsInfo;

describe("ExportInfo", () => {
	describe("_resetProvideInfo", () => {
		it("clears the pure-provide bit so a rebuilt impure export is not left marked pure", () => {
			const info = new ExportInfo("foo");
			info.pureProvide = true;
			expect(info.pureProvide).toBe(true);

			info._resetProvideInfo();

			// FlagDependencyExports only ever sets pureProvide true, so without the
			// reset an export that turned impure would incorrectly stay pure
			expect(info.pureProvide).toBeUndefined();
		});

		it("keeps an owned nested exportsInfo and resets it in place", () => {
			const info = new ExportInfo("foo");
			const nested = info.createNestedExportsInfo();
			const nestedExport = nested.getExportInfo("bar");
			nestedExport.provided = true;
			nestedExport.canMangleUse = false;

			info._resetProvideInfo();

			const kept =
				/** @type {import("../../lib/graph/ExportsInfo")} */
				(info.getNestedExportsInfo());
			expect(kept).toBe(nested);
			// provide side reset in place, use side untouched
			expect(kept.getExportInfo("bar").provided).toBeUndefined();
			expect(kept.getExportInfo("bar").canMangleUse).toBe(false);
		});

		it("resets provide-side fields to the undetermined state", () => {
			const info = new ExportInfo("foo");
			info.provided = true;
			info.terminalBinding = true;
			info.canMangleProvide = false;

			info._resetProvideInfo();

			expect(info.provided).toBeUndefined();
			expect(info.terminalBinding).toBe(false);
			expect(info.canMangleProvide).toBeUndefined();
		});

		it("clears the target map, the max-target memo and canInlineProvide", () => {
			const info = new ExportInfo("foo");
			// stand-ins: the target is only stored and compared by identity
			info.setTarget(
				/** @type {Dependency} */ ({}),
				/** @type {ModuleGraphConnection} */ ({}),
				["a"],
				1
			);
			// prime the memo so a stale entry would be observable
			info._getMaxTarget();
			info.canInlineProvide = new InlinedValue("boolean", true);

			info._resetProvideInfo();

			expect(info._target).toBeUndefined();
			expect(info._maxTarget).toBeUndefined();
			expect(info.canInlineProvide).toBeUndefined();
		});

		it("resets two levels of owned nested exports info in place", () => {
			const info = new ExportInfo("foo");
			const nested = info.createNestedExportsInfo();
			const deep = nested.getExportInfo("bar").createNestedExportsInfo();
			deep.getExportInfo("baz").provided = true;

			info._resetProvideInfo();

			expect(nested.getExportInfo("bar").getNestedExportsInfo()).toBe(deep);
			expect(deep.getExportInfo("baz").provided).toBeUndefined();
		});
	});

	describe("_resetUseInfo", () => {
		it("preserves the pure-provide bit (provide info is untouched)", () => {
			const info = new ExportInfo("foo");
			info.pureProvide = true;

			info._resetUseInfo();

			expect(info.pureProvide).toBe(true);
		});

		it("resets use-side fields but keeps provide info", () => {
			const info = new ExportInfo("foo");
			info.provided = true;
			info.canMangleUse = false;

			info._resetUseInfo();

			expect(info.canMangleUse).toBeUndefined();
			expect(info.provided).toBe(true);
		});

		it("recurses into an owned nested exportsInfo", () => {
			const info = new ExportInfo("foo");
			const nested = info.createNestedExportsInfo();
			const nestedExport = nested.getExportInfo("bar");
			nestedExport.canMangleUse = false;

			info._resetUseInfo();

			expect(nested.getExportInfo("bar").canMangleUse).toBeUndefined();
		});

		it("resets global and per-runtime usage state and the used name", () => {
			const info = new ExportInfo("foo");
			info.setHasUseInfo();
			info.setUsed(UsageState.Used, undefined);
			info.setUsed(UsageState.Used, "main");
			info.setUsedName("a");

			info._resetUseInfo();

			// no use info at all until the plugin re-initializes
			expect(info.getUsed("main")).toBe(UsageState.NoInfo);
			// after re-init the cleared state reads as unused in every runtime
			info.setHasUseInfo();
			expect(info.getUsed(undefined)).toBe(UsageState.Unused);
			expect(info.getUsed("main")).toBe(UsageState.Unused);
			// and a fresh use resolves to the export's own name, not the stale "a"
			info.setUsed(UsageState.Used, "main");
			expect(info.getUsedName(undefined, "main")).toBe("foo");
		});

		it("recurses through two levels of owned nested exports info", () => {
			const info = new ExportInfo("foo");
			const nested = info.createNestedExportsInfo();
			const deep = nested.getExportInfo("bar").createNestedExportsInfo();
			deep.getExportInfo("baz").canMangleUse = false;

			info._resetUseInfo();

			expect(deep.getExportInfo("baz").canMangleUse).toBeUndefined();
		});
	});

	describe("setHasProvideInfo", () => {
		it("recurses into an owned nested exportsInfo so a provide reset can be re-merged", () => {
			const info = new ExportInfo("foo");
			const nested = info.createNestedExportsInfo();
			nested.getExportInfo("bar").provided = true;

			info._resetProvideInfo();
			info.setHasProvideInfo();

			// FlagDependencyExports only upgrades provided from false/null, never
			// from undefined, so the re-init must reach nested exports too
			expect(nested.getExportInfo("bar").provided).toBe(false);
			expect(nested.getExportInfo("bar").canMangleProvide).toBe(true);
		});
	});
});

describe("ExportsInfo", () => {
	it("_resetProvidedExports clears the pure-provide bit on every export", () => {
		const exportsInfo = new ExportsInfo();
		const info = exportsInfo.getExportInfo("foo");
		info.pureProvide = true;
		exportsInfo.otherExportsInfo.pureProvide = true;

		exportsInfo._resetProvidedExports();

		expect(exportsInfo.getExportInfo("foo").pureProvide).toBeUndefined();
		expect(exportsInfo.otherExportsInfo.pureProvide).toBeUndefined();
	});

	it("_resetUsedExports resets use info on every export but keeps provide info", () => {
		const exportsInfo = new ExportsInfo();
		const info = exportsInfo.getExportInfo("foo");
		info.provided = true;
		info.canMangleUse = false;

		exportsInfo._resetUsedExports();

		expect(exportsInfo.getExportInfo("foo").canMangleUse).toBeUndefined();
		expect(exportsInfo.getExportInfo("foo").provided).toBe(true);
	});

	it("_resetUsedExports drops the inlined-exports fast-path flag", () => {
		const exportsInfo = new ExportsInfo();
		exportsInfo.markInlinedExports();

		exportsInfo._resetUsedExports();

		expect(exportsInfo._hasInlinedExports).toBe(false);
	});

	it("getOwnExportInfo creates an owned export info and reuses it", () => {
		const exportsInfo = new ExportsInfo();
		expect([...exportsInfo.ownedExports]).toHaveLength(0);

		const created = exportsInfo.getOwnExportInfo("foo");

		expect(created.name).toBe("foo");
		expect([...exportsInfo.ownedExports]).toEqual([created]);
		expect(exportsInfo.getOwnExportInfo("foo")).toBe(created);
	});

	it("getOwnExportInfo owns the export a redirect would have answered", () => {
		const exportsInfo = new ExportsInfo();
		const redirectTarget = new ExportsInfo();
		exportsInfo.setRedirectNamedTo(redirectTarget);
		const redirected = redirectTarget.getExportInfo("foo");

		// getExportInfo follows the redirect, getOwnExportInfo never does
		expect(exportsInfo.getExportInfo("foo")).toBe(redirected);
		expect(exportsInfo.getOwnExportInfo("foo")).not.toBe(redirected);
	});

	it("_resetUsedExports does not wipe a redirect target owned by another module", () => {
		const exportsInfo = new ExportsInfo();
		const redirectTarget = new ExportsInfo();
		exportsInfo.setRedirectNamedTo(redirectTarget);
		const info = redirectTarget.getExportInfo("foo");
		info.canMangleUse = false;

		exportsInfo._resetUsedExports();

		// the target belongs to target.module; wiping it would lose usage that
		// module's own reset/re-trace is responsible for
		expect(redirectTarget.getExportInfo("foo").canMangleUse).toBe(false);
	});
});

describe("ExportsInfo#_hashesLike", () => {
	/**
	 * @param {ExportsInfo} exportsInfo exports info
	 * @returns {string} its hash in runtime "main"
	 */
	const hashOf = (exportsInfo) => {
		const hash = createHash("xxhash64");
		exportsInfo.updateHash(hash, "main");
		return /** @type {string} */ (hash.digest("hex"));
	};

	/**
	 * @param {ExportsInfo} a one exports info
	 * @param {ExportsInfo} b the other
	 * @returns {boolean} whether the walk finds them alike, checked against their hashes when it does
	 */
	const alike = (a, b) => {
		const same = a._hashesLike(b, "main", new Map(), new Map());
		if (same) expect(hashOf(a)).toBe(hashOf(b));
		return same;
	};

	/**
	 * @returns {ExportsInfo} an exports info providing and using "a" and "b"
	 */
	const create = () => {
		const exportsInfo = new ExportsInfo();
		exportsInfo.setHasUseInfo();
		for (const name of ["a", "b"]) {
			const info = exportsInfo.getExportInfo(name);
			info.provided = true;
			info.setUsed(UsageState.Used, "main");
		}
		return exportsInfo;
	};

	it("finds two with the same exports alike", () => {
		expect(alike(create(), create())).toBe(true);
	});

	it("skips exports with nothing to hash, as the hash does", () => {
		const other = create();
		other.getExportInfo("c");
		expect(alike(create(), other)).toBe(true);
		expect(alike(other, create())).toBe(true);
	});

	it("tells apart each field the hash reads", () => {
		/** @type {((info: InstanceType<typeof ExportInfo>) => void)[]} */
		const changes = [
			(info) => info.setUsed(UsageState.Unused, "main"),
			(info) => {
				info.provided = false;
			},
			(info) => {
				info.terminalBinding = true;
			},
			(info) => {
				info.pureProvide = true;
			},
			(info) => info.setUsedName("renamed")
		];
		for (const change of changes) {
			const other = create();
			change(other.getExportInfo("b"));
			expect(alike(create(), other)).toBe(false);
		}
	});

	it("tells apart an export with information on one side only", () => {
		const other = create();
		other.getExportInfo("c").provided = true;
		expect(alike(create(), other)).toBe(false);
		expect(alike(other, create())).toBe(false);
	});

	it("compares nested exports infos", () => {
		const nested = create();
		nested.getExportInfo("a").createNestedExportsInfo();
		expect(alike(nested, create())).toBe(false);
		expect(alike(create(), nested)).toBe(false);
		const other = create();
		other.getExportInfo("a").createNestedExportsInfo();
		expect(alike(nested, other)).toBe(true);
		/** @type {ExportsInfo} */ (
			other.getExportInfo("a").exportsInfo
		).getExportInfo("x").provided = true;
		expect(alike(nested, other)).toBe(false);
	});

	it("compares where a walk reaches an exports info again", () => {
		const cyclic = create();
		cyclic.getExportInfo("a").exportsInfo = cyclic;
		const other = create();
		other.getExportInfo("a").exportsInfo = other;
		expect(alike(cyclic, other)).toBe(true);
		const fresh = create();
		fresh.getExportInfo("a").exportsInfo = create();
		expect(alike(cyclic, fresh)).toBe(false);
		expect(alike(fresh, cyclic)).toBe(false);
	});

	it("compares where a walk reaches its root again through its other exports", () => {
		const cyclic = create();
		cyclic.otherExportsInfo.exportsInfo = cyclic;
		const other = create();
		other.otherExportsInfo.exportsInfo = other;
		expect(alike(cyclic, other)).toBe(true);
		const fresh = create();
		fresh.otherExportsInfo.exportsInfo = create();
		expect(alike(cyclic, fresh)).toBe(false);
		expect(alike(fresh, cyclic)).toBe(false);
	});

	it("compares where a walk reaches its root again through a redirect", () => {
		/**
		 * @param {boolean} cyclic whether the redirect target leads back to the root
		 * @returns {ExportsInfo} an exports info redirecting to one whose export "a" nests an exports info
		 */
		const redirecting = (cyclic) => {
			const root = create();
			const target = create();
			target.getExportInfo("a").exportsInfo = cyclic ? root : create();
			root.setRedirectNamedTo(target);
			return root;
		};
		expect(alike(redirecting(true), redirecting(true))).toBe(true);
		expect(alike(redirecting(true), redirecting(false))).toBe(false);
		expect(alike(redirecting(false), redirecting(true))).toBe(false);
	});

	it("compares the exports infos they redirect to", () => {
		const redirected = create();
		redirected.setRedirectNamedTo(create());
		expect(alike(redirected, create())).toBe(false);
		const other = create();
		other.setRedirectNamedTo(create());
		expect(alike(redirected, other)).toBe(true);
		const target = create();
		target.getExportInfo("a").setUsed(UsageState.Unused, "main");
		const changed = create();
		changed.setRedirectNamedTo(target);
		expect(alike(redirected, changed)).toBe(false);
	});
});
