let value;
// eslint-disable-next-line no-unused-vars
class C {
	static {
		{
			// eslint-disable-next-line no-unused-vars
			function require() {}
		}
		value = require("./only.js");
	}
}
module.exports = value;
