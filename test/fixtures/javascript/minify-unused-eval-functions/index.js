function removable(value) {
	function unreadEvalReader() {
		eval("value");
	}
	return value + 1;
}
function dynamic(code) {
	function reachedByOuterEval() {
		eval("console.log('dynamic call')");
	}
	eval(code);
}
function live() {
	var retainedValue = "live call";
	function liveEvalReader() {
		eval("console.log(retainedValue)");
	}
	liveEvalReader();
}
function chained(code) {
	function firstEvalReader() {
		eval("secondEvalReader()");
	}
	function secondEvalReader() {
		eval("console.log('transitive call')");
	}
	eval(code);
}
function written() {
	function writtenEvalReader() {
		eval("console.log('old')");
	}
	writtenEvalReader = function () {
		console.log("written call");
	};
	writtenEvalReader();
}
function duplicate() {
	function duplicateEvalReader() {
		eval("console.log('old duplicate')");
	}
	function duplicateEvalReader() {
		console.log("last duplicate");
	}
	duplicateEvalReader();
}
function throughWith(values) {
	function reachedThroughWith() {
		eval("console.log('with call')");
	}
	with (values) {
		eval("reachedThroughWith()");
	}
}
function globalEvalReader() {
	eval("console.log('global call')");
}
this.removable = removable;
console.log(removable(2));
dynamic("reachedByOuterEval()");
live();
chained("firstEvalReader()");
written();
duplicate();
throughWith({});
this["globalEvalReader"]();
