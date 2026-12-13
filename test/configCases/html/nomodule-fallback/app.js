import "./count.js";

import("./lazy.js").then(function (lazy) {
	window.lazy = lazy.default;
});
window.app = "app";
