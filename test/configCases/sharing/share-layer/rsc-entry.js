export const loadRscModules = () =>
	Promise.all([
		import("shared-pkg"),
		import("rsc-only"),
		import("lib/a"),
		import("./local")
	]);
