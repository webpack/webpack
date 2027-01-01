// A function called by a statement prints its body there, and so does one its
// `return` calls: that one's `return` must not leave what stands around both.
var log = [];
function note(value) {
	log.push(value);
	return value;
}
function held(value) {
	note("held");
	return { value: value };
}
function outer(value) {
	middle(value);
	note("after");
}
function inner(value) {
	const same = value;
	var unread = value === same ? held(value).value : 1;
	return note(5);
}
function middle(value) {
	note(value);
	return inner(2);
}
outer(1);
function caller(count) {
	guarded(count);
	note("last");
}
function leaving(value) {
	const same = value;
	var unread = value === { a: same, b: value } ? held(value).value : same;
	return note(6);
}
function guarded(count) {
	if (held(count).value) {
		note("guarded");
		for (let i = 0; i < 2; i++) note(i);
	} else note("empty");
	return leaving(3);
}
caller(1);
console.log(log.join());
