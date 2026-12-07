(function () {
	function alloc(size, fill, encoding) {
		check(size);
		if (size <= 0) {
			return create(size);
		}
		if (fill !== undefined) {
			return typeof encoding === "string" ? create(size).fill(fill, encoding) : create(size).fill(fill);
		}
		return create(size);
	}
	Buffer.alloc = function (size, fill, encoding) {
		return alloc(size, fill, encoding);
	};

	function readsThis(value) {
		return this.base + value;
	}
	Buffer.readsThis = function (value) {
		return readsThis(value);
	};

	function readsArguments(value) {
		if (value) throw new Error(arguments.length);
		return value;
	}
	Buffer.readsArguments = function (value) {
		return readsArguments(value);
	};

	function swaps(first, second) {
		if (first) throw first;
		return second;
	}
	Buffer.swaps = function (first, second) {
		return swaps(second, first);
	};
})();
