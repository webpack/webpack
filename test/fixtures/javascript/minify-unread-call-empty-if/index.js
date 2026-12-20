(function () {
	var log = [];
	function warnOnly(type, props) {
		if (props.suppress !== true);
	}
	function warnThenRun(props) {
		if (props.suppress !== true);
		log.push("ran");
	}
	function exitThenWarn(props) {
		if (props.skip) return;
		if (props.suppress !== true);
		log.push("after");
	}
	function check(type, props, kind) {
		switch (kind) {
			case 13:
				warnOnly(type, props);
				break;
			case 1:
				log.push("one");
		}
		warnThenRun(props);
		exitThenWarn(props);
		return log.join();
	}
	console.log(
		check("a", { suppress: true }, 13),
		check("b", { skip: true }, 1)
	);
})();
