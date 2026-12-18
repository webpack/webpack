// React's `pushInnerHTML` writes the `null` first, as esbuild does.
function push(target, value) {
	if (null != value) {
		value = value.html;
		null !== value && void 0 !== value && target.push("" + value);
	}
}
function isMissing(value) {
	value = value.html;
	return null === value || void 0 === value;
}
function isPresent(value) {
	value = value.html;
	return void 0 !== value && null !== value;
}
function read(value) {
	var html = value.html;
	return null !== html && void 0 !== html;
}
// A left folding to `undefined` but printing otherwise keeps the binding.
function readConditional(value, flag) {
	var html = value.html;
	return (flag ? void 0 : void 0) !== html && null !== html;
}
function readCall(value) {
	var html = value.html;
	return (function () {})() !== html && null !== html;
}
function readVoidName(value, other) {
	var html = value.html;
	return void other !== html && null !== html;
}
function readVoidOne(value) {
	var html = value.html;
	return void 1 !== html && null !== html;
}
// An unset local and `void x` print as themselves, so neither pairs.
var seen = [];
function pushUnset(target, value) {
	var missing;
	seen.push(missing);
	value = value.html;
	missing !== value && null !== value && target.push("" + value);
}
function readVoidRight(value, other) {
	var html = value.html;
	return html !== void other && null !== html;
}
function pushVoidRight(target, value, other) {
	value = value.html;
	value !== void other && null !== value && target.push("" + value);
}
var reads = 0;
var counted = {
	get html() {
		reads++;
		return "x";
	}
};
var target = [];
push(target, { html: "{\"data\":123}" });
push(target, { html: null });
push(target, null);
console.log(target.join("|"));
console.log(isMissing({ html: "x" }), isMissing({}), isMissing({ html: null }));
console.log(isPresent({ html: "x" }), isPresent({}), isPresent({ html: null }));
console.log(read({ html: "x" }), read({}), read({ html: null }));
console.log(readConditional({ html: "x" }, true), readConditional({}, false));
console.log(readCall({ html: "x" }), readCall({ html: null }));
console.log(readVoidName(counted, 1), readVoidOne(counted), reads);
console.log(readVoidName({}, 1), readVoidOne({ html: null }));
var unset = [];
pushUnset(unset, { html: "{}" });
pushUnset(unset, { html: null });
pushVoidRight(unset, { html: "[]" }, 1);
pushVoidRight(unset, { html: null }, 1);
console.log(unset.join("|"), seen.length);
console.log(readVoidRight(counted, 1), readVoidRight({}, 1), reads);
