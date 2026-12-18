(function () {
	var log = [];
	function check(name) {
		log.push(name);
		return name.length > 3;
	}
	function define(options) {
		log.push(JSON.stringify(options));
	}
	function run(other) {
		var forced = !check("from");
		define({ target: "Array", stat: !0, forced: forced });
		var negative = check("of");
		define({ offset: -1, missing: void 0, kind: typeof 1, forced: negative });
		var read = check("keys");
		define({ flag: !other, forced: read });
	}
	run(1);
	console.log(log.join());
})();
