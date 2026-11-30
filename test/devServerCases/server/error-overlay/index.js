const el = document.getElementById("app");
el.textContent = require("./message");
if (module.hot) {
	module.hot.accept("./message", () => {
		el.textContent = require("./message");
	});
}
