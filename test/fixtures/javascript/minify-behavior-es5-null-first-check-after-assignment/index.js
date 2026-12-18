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
var target = [];
push(target, { html: "{\"data\":123}" });
push(target, { html: null });
push(target, null);
console.log(target.join("|"));
console.log(isMissing({ html: "x" }), isMissing({}), isMissing({ html: null }));
console.log(isPresent({ html: "x" }), isPresent({}), isPresent({ html: null }));
console.log(read({ html: "x" }), read({}), read({ html: null }));
