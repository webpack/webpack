(() => {
	function unset() {
		var value = value;
		return value;
	}
	function passed(value) {
		var value = value;
		return value;
	}
	function writtenFirst() {
		value = 2;
		var value = value;
		return value;
	}
	function inLoop(count) {
		const seen = [];
		for (var i = 0; i < count; i++) {
			var last = last;
			seen.push(last);
			last = i;
		}
		return seen;
	}
	console.log(unset(), passed(3), writtenFirst(), inLoop(3));
})();
