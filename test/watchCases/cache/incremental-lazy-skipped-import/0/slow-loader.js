/** @type {import("../../../../../").LoaderDefinition} */
module.exports = function slowLoader(source) {
	const callback = this.async();
	// lets `lib` defer `b.js` before this module requests it
	setTimeout(() => callback(null, source), 100);
};
