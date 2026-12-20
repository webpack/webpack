self.postMessage(require("./message"));
if (module.hot) {
	module.hot.accept("./message", () => {
		self.postMessage(require("./message"));
	});
}
