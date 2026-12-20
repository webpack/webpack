var log = [];
function use(value) {
	log.push(value);
	return value;
}
function run(param) {
	// Read once more by a `var` nothing reads: moved to its call.
	function viaVar() {
		return "var";
	}
	var unusedVar = viaVar;
	use(viaVar());
	// Read once more by an assignment nothing reads: moved to its call.
	var unusedSet;
	function viaAssignment() {
		return "set";
	}
	unusedSet = viaAssignment;
	use(viaAssignment());
	// Set to a name that is read: stays.
	function viaReadName() {
		return "read";
	}
	var readName = viaReadName;
	if (param) readName = null;
	use(readName === viaReadName);
	// Set to two names nothing reads: stays.
	function twice() {
		return "twice";
	}
	var first = twice;
	var second = twice;
	// Set to a parameter: stays.
	function toParam() {
		return "param";
	}
	param = toParam;
	use(toParam());
	// Read twice as a call: stays.
	function called() {
		return "called";
	}
	use(called());
	use(called());
	// Read by a `var` before a `var` declares it: stays.
	var early = late;
	use(typeof early);
	var late = function () {
		return "late";
	};
	use(late());
	return param === toParam;
}
log.push(run(0));
console.log(log.join(","));
