// The re-export React's entry points use.
if (process.env.NODE_ENV === "production") {
	module.exports = require("./impl");
} else {
	module.exports = require("./impl");
}
