function record(value) {
	console.log("effect", value);
	return value;
}
globalThis.guardFns = {
	mul(value) {
		return (function (read) {
			return value * read();
		})(function () {
			return (record("mul"), 1);
		});
	},
	left(value) {
		return (function (read) {
			return read() * value;
		})(function () {
			return (record("left"), 1);
		});
	},
	div(value) {
		return (function (read) {
			return value / read();
		})(function () {
			return (record("div"), 1);
		});
	},
	sub(value) {
		return (function (read) {
			return value - read();
		})(function () {
			return (record("sub"), 0);
		});
	},
	derived(value) {
		return (function (read) {
			return value * (read() - 1);
		})(function () {
			return (record("derived"), 2);
		});
	},
	optional(value) {
		return (function (read) {
			return value * read?.();
		})(function () {
			return (record("optional"), 1);
		});
	},
	bitwise(value) {
		return (function (read) {
			return value * (read() - 11);
		})(function () {
			return (globalThis.input() | 0, 12);
		});
	}
};
console.log("after");
