import { loadRscModules } from "./rsc-entry";

it("should share and layer modules separately by issuerLayer and explicit layer", async () => {
	await __webpack_init_sharing__("default");
	await __webpack_init_sharing__("rsc");
	await __webpack_init_sharing__("custom");

	const [
		defaultSharedPkg,
		forcedLayerPkg,
		unlayeredRscOnly,
		defaultLibA,
		defaultLocal,
		[rscSharedPkg, rscOnly, rscLibA, rscLocal]
	] = await Promise.all([
		import("shared-pkg"),
		import("forced-layer-pkg"),
		import("rsc-only"),
		import("lib/a"),
		import("./local"),
		loadRscModules()
	]);

	expect(defaultSharedPkg.name).toBe("shared-pkg");
	expect(defaultSharedPkg.__layerTag).toBe(undefined);
	expect(rscSharedPkg.name).toBe("shared-pkg");
	expect(rscSharedPkg.__layerTag).toBe("rsc");

	expect(forcedLayerPkg.name).toBe("forced-layer-pkg");
	expect(forcedLayerPkg.__layerTag).toBe("custom-layer");

	expect(unlayeredRscOnly.name).toBe("rsc-only");
	expect(unlayeredRscOnly.__layerTag).toBe(undefined);
	expect(rscOnly.name).toBe("rsc-only");
	expect(rscOnly.__layerTag).toBe("rsc");

	expect(defaultLibA.name).toBe("lib/a");
	expect(defaultLibA.__layerTag).toBe(undefined);
	expect(rscLibA.name).toBe("lib/a");
	expect(rscLibA.__layerTag).toBe("rsc");

	expect(defaultLocal.name).toBe("local");
	expect(defaultLocal.__layerTag).toBe(undefined);
	expect(rscLocal.name).toBe("local");
	expect(rscLocal.__layerTag).toBe("rsc");

	expect(Object.keys(__webpack_share_scopes__.default)).toEqual(
		expect.arrayContaining(["shared-pkg", "lib/a", "./local"])
	);
	expect(__webpack_share_scopes__.default["rsc-only"]).toBe(undefined);
	expect(__webpack_share_scopes__.default["forced-layer-pkg"]).toBe(undefined);

	expect(Object.keys(__webpack_share_scopes__.rsc)).toEqual(
		expect.arrayContaining(["shared-pkg", "rsc-only", "lib/a", "./local"])
	);
	expect(Object.keys(__webpack_share_scopes__.custom)).toEqual([
		"forced-layer-pkg"
	]);
});
