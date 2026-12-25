// A loop testing the call of a local function prints its body, but where the
// function is another's, declares more or changes between.
function walksOther(item) {
	var more = given;
	while (more(item)) return;
}
function walksEmpty(node) {
	var traverse = function (item) {};
	while (traverse(node)) ;
	say("walked");
}
function stepsOther(node) {
	var step = given;
	for (; step(node); ) return;
}
async function walksRest(node) {
	var traverse = function (...items) {};
	while (traverse(node)) ;
}
function scans(text, pattern) {
	while ((match = pattern.exec(text))) say(match[0]);
}
(function () {
	for (var start = say("start"); 0; ) ;
})();
function leavesTwice() {
	for (;;) {
		if (given(0)) break;
		if (say(1)) break;
		for (let index in given) ;
	}
}
for (; say(1); ) {
	break;
	for (; given(1); ) {
		var inner = 1;
	}
	var { inner } = given;
}
for (let key in (say(1), {})) ;
outer: while (1) {
	inner: {
		/*#__PURE__*/ break outer;
	}
}
function guards(first) {
	if (first) return;
	do {
		;
	} while (first);
	say("after");
}
(function () {
	function shows(value = say) {
		return function () {
			say(value);
		}();
	}
	for (var key in { own: 1 }) shows(key);
})();
var match;
walksOther(1);
walksEmpty(1);
stepsOther(1);
walksRest(1);
scans("ab", /b/g);
leavesTwice();
guards(0);
function guardsUnread(first) {
	if (first) return;
	do {
		;
	} while (first);
}
guardsUnread(0);
function scansOnly(text, pattern) {
	;
	while (matched = pattern.exec(text)) ;
}
var matched;
scansOnly(1, /b/g);
for (var key = (say) in (state = (stored = say, ({ own: 1 })))) ;
var state, stored;
for (let name in ((say), { own: 1 })) ;
