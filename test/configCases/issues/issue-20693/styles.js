if (module.hot) {
	module.exports = "enabled";
} else {
	throw new Error("[HMR] Hot Module Replacement is disabled.");
}
