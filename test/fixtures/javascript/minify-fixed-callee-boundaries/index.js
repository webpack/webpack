function first(value) {
	console.log("first", value);
	return value;
}
function second(value) {
	console.log("second", value);
	return value;
}
console.changed = function (callback, index) {
	"use strict";
	index.valueOf = function () {
		callback = second;
		return 0;
	};
	return index >= 0 ? callback(1) : callback(2);
};
console.log("changed", console.changed(first, {}));
console.mapped = function (callback, index) {
	var args = arguments;
	index.valueOf = function () {
		args[0] = second;
		return 0;
	};
	return index >= 0 ? callback(3) : callback(4);
};
console.log("mapped", console.mapped(first, {}));
console.member = function (holder, index) {
	"use strict";
	return index >= 0 ? holder.callback(5) : holder.callback(6);
};
console.log(
	"member",
	console.member(
		{
			get callback() {
				console.log("getter");
				return first;
			}
		},
		{
			valueOf: function () {
				console.log("before getter");
				return 0;
			}
		}
	)
);
console.alias = function (callback, index) {
	"use strict";
	var alias = callback;
	return index >= 0 ? alias(7) : alias(8);
};
console.log("alias", console.alias(first, console.unknown));
console.multiple = function (callback, index) {
	"use strict";
	return index >= 0
		? callback(console.log("argument"), 9)
		: callback(console.log("argument"), 10);
};
console.log(
	"multiple",
	console.multiple(first, {
		valueOf: function () {
			console.log("before argument");
			return 0;
		}
	})
);
console.optional = function (callback, index) {
	"use strict";
	return index >= 0 ? callback?.(11) : callback?.(12);
};
console.log(
	"optional",
	console.optional(null, {
		valueOf: function () {
			console.log("optional test");
			return 0;
		}
	})
);
console.defaults = function (
	run = () => (console.unknown >= 0 ? callback(13) : callback(14)),
	callback = run()
) {
	return callback;
};
try {
	console.defaults();
} catch (error) {
	console.log("default", error.name);
}
console.notCallable = function (callback, index) {
	"use strict";
	return index >= 0 ? callback(console.log("chosen")) : callback(16);
};
try {
	console.notCallable(null, {
		valueOf: function () {
			console.log("before throw");
			return 0;
		}
	});
} catch (error) {
	console.log("noncallable", error.name);
}
console.arrow = (callback, index) =>
	index >= 0 ? callback(17) : callback(18);
console.log("arrow", console.arrow(first, console.unknown));
console.generator = function* (callback) {
	"use strict";
	return (yield 19) >= 0 ? callback(20) : callback(21);
};
var iterator = console.generator(first);
console.log("yield", iterator.next().value);
console.log("resume", iterator.next(-1).value);
console.branch = function (callback, index) {
	"use strict";
	if (index >= 0) {
		return callback(22);
	} else {
		return callback(23);
	}
};
console.log("branch", console.branch(first, console.unknown));
