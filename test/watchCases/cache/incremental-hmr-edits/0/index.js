var state = require("./state");
var current = require("./value");
module.hot.accept("./value", function() {
	current = require("./value");
	state.accepted++;
});
module.exports = {
	read: function() { return current; },
	state: function() { return state; },
	update: function() { return module.hot.check(true); }
};
