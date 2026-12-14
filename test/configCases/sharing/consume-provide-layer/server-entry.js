export const loadServer = () =>
	Promise.all([import("auto-pkg"), import("mf-pkg")]);
