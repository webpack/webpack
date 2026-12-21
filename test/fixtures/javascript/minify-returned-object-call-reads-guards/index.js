(function () {
	console.log("getter-callee");
	var o = {
		get p() {
			console.log("callee-get");
			return function () {
				return { a: 1 };
			};
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("getter-selected");
	var o = {
		p: function () {
			return {
				get a() {
					console.log("value-get");
					return 1;
				}
			};
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("getter-unselected");
	var o = {
		p: function () {
			return {
				a: 105,
				get b() {
					console.log("unused-get");
					return 2;
				}
			};
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("callee-effects");
	console.log(
		(console.log("callee"),
		function () {
			return { a: 1 };
		})().a
	);
})();

(function () {
	console.log("property-initializer-effects");
	var o = {
		other: console.log("other"),
		p: function () {
			return { a: 1 };
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("returned-effects");
	var o = {
		p: function () {
			return { a: 1, b: console.log("returned") };
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("prefix-effects");
	var o = {
		p: function () {
			console.log("prefix");
			return { a: 1 };
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("default-effect");
	var o = {
		p: function (a = (console.log("default"), 1)) {
			return { a: 1 };
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("argument-effect");
	var o = {
		p: function () {
			return { a: 1 };
		}
	};
	console.log(o.p(console.log("argument")).a);
})();

(function () {
	console.log("arguments-read");
	var o = {
		p: function () {
			return { a: arguments.length };
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("arrow-arguments-read");
	function outer() {
		var o = { p: () => ({ a: arguments.length }) };
		return o.p().a;
	}
	console.log(outer(1));
})();

(function () {
	console.log("async");
	var o = {
		p: async function () {
			return { a: 1 };
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("generator");
	var o = {
		p: function* () {
			return { a: 1 };
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("method-this");
	var o = {
		q: 2,
		p: function () {
			return { a: this.q };
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("strict-directive");
	var o = {
		p: function () {
			"use strict";
			return { a: 106 };
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("prototype-getter");
	var o = {
		p: function () {
			return {
				__proto__: {
					get a() {
						console.log("prototype-get");
						return 1;
					}
				}
			};
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("proxy-callee");
	var o = new Proxy(
		{
			p: function () {
				return { a: 1 };
			}
		},
		{
			get: function (target, key) {
				console.log("callee-trap", key);
				return target[key];
			}
		}
	);
	console.log(o.p().a);
})();

(function () {
	console.log("proxy-returned");
	var o = {
		p: function () {
			return new Proxy(
				{ a: 1 },
				{
					get: function (target, key) {
						console.log("value-trap", key);
						return target[key];
					}
				}
			);
		}
	};
	console.log(o.p().a);
})();

(function () {
	console.log("getter-throw");
	var o = {
		get p() {
			console.log("callee-get");
			throw Error("stop");
		}
	};
	try {
		console.log(o.p().a);
	} catch (e) {
		console.log(e.name, e.message);
	}
})();
