(function () {
	var REPLACE = "replace";
	var substitutes = (function () {
		if (/./[REPLACE]) {
			return /./[REPLACE]("a", "$0") === "";
		}
		return false;
	})();
	function plusOne(target, fallback) {
		var picked = (function () {
			if (target.key) return target.value;
			return fallback;
		})();
		return picked + 1;
	}
	var bound = {
		key: true,
		read: function () {
			return (function () {
				if (this && this.key) return 1;
				return 2;
			})();
		}
	};
	console.log(substitutes, plusOne({ key: 1, value: 2 }, 3), plusOne({}, 4), bound.read());
})();
