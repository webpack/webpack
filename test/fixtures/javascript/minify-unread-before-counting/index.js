(function () {
	// What nothing reads goes first, so what is left reads each helper once.
	function wrap(make) {
		return make(value(1));
	}
	const first = /* #__PURE__ */ wrap((number) => number + 1);
	const unread = /* #__PURE__ */ wrap((number) => number + 2);
	log("wrapped", first);

	let flag;
	const sets = function () {
		flag = true;
	};
	log("flag", flag);

	function chain() {
		return link() + 1;
	}
	function link() {
		return value(5);
	}
	log("link", link());

	// Each of these runs something, so it stays.
	log(
		"throws",
		attempt(() => {
			var unset = undeclaredName;
			return "no";
		})
	);
	log(
		"dead zone",
		attempt(() => {
			const unset = [later];
			const later = 1;
			return "no";
		})
	);

	// The names a scope may take again are those nothing in it reads.
	var a = 1;
	var caught = "no";
	try {
		throw value(1);
	} catch (outer) {
		try {
			throw value(0);
		} catch (a) {
			if (outer) caught = "yes";
		}
	}
	log("caught", caught);
})();
(function () {
	// A default reading a later parameter throws, though nothing reads the value.
	function defaulted(
		first = (function () {
			var unread = [second];
			log("defaulted", "body");
		})(),
		second = 2
	) {
		log("defaulted", first, second);
	}
	try {
		defaulted();
	} catch (error) {
		log("defaulted", error.name);
	}
	defaulted(1);
})();
