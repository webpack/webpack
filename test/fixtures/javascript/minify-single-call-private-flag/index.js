function named() {
	var first = false;
	function initialize() {
		if (first) return;
		first = true;
	}
	initialize();
	console.log("named");
}

function immediate() {
	var second = !1;
	!function () {
		if (!second) second = !0;
	}();
	console.log("immediate");
}

function observed() {
	var observedFlag = false;
	function set() {
		if (observedFlag) return;
		observedFlag = true;
	}
	set();
	console.log(observedFlag);
}

named();
immediate();
observed();
