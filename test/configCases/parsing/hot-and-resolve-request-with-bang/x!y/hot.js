exports.dep = require("./dep.js");

if (module.hot) {
	module.hot.accept(__dirname + "/dep.js", () => {});
	module.hot.decline(__dirname + "/dep.js");
}
