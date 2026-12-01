define("pkg/dep", [], function () {
	return "local";
});
define("pkg/main", true ? ["./dep"] : [], function (dep) {
	return dep;
});
define("pkg/defined", LOCAL_DEPS, function (dep) {
	return dep;
});
define(["pkg/main", "pkg/defined"], function (main, defined) {
	return [main, defined];
});
