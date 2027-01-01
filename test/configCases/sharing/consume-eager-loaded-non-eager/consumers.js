module.exports = {
	any: () => import("any"),
	version: () => import("version"),
	"strict-version": () => import("strict-version"),
	singleton: () => import("singleton"),
	"singleton-version": () => import("singleton-version"),
	"strict-singleton-version": () => import("strict-singleton-version")
};
