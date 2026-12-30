import.meta.webpackContext("./parent-on", {
	mode: "lazy",
	chunkName: "preload-on",
	preload: true
});
import.meta.webpackContext("./parent-off", {
	mode: "lazy",
	chunkName: "preload-off",
	preload: false
});