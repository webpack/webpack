(function () {
	return show;
	function pick(value) {
		var property = value.label;
		if (property) return property;
		return value;
	}
	function show(input, count) {
		while (count--) console.log(pick(input));
	}
})({ get label() { console.log("read"); return "label"; } }, 2);
