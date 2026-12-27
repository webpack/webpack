var change;
var show = (function () {
	return run;
	function pick(value) {
		var property = value.label;
		if (property) return property;
		return value;
	}
	function run(input) {
		change = () => input = null;
		return pick(input);
	}
})();
console.log(show({ get label() { change(); return false; }, id: 3 }).id);
