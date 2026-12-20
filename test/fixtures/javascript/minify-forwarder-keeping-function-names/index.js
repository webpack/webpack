(function () {
	function read(value) {
		try {
			value.check();
		} catch (error) {}
		return value.size;
	}
	var wrapper = function (value) {
		return read(value);
	};
	console.log(wrapper.name, wrapper({ size: 3 }));
})();
