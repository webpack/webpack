// A call reading one member of what its function makes prints that member, but
// where the key, the object or what is passed runs or stays unknown.
function* selects() {
	const make = (key) => given;
	const read = make(1);
	const value = read({ item: say(1) });
}
function selectsMember() {
	const make = (key) => (data) => data[key];
	const read = make(1);
	const value = read({ item: say(1) });
}
function selectsOther() {
	const make = (key) => (data) => given[key];
	const read = make(1);
	const value = read({ item: say(1) });
}
function selectsCall() {
	const createSelector = (key) => (data) => say(key);
	var selector = createSelector(1);
	say(selector({ value: given(1) }));
}
(function () {
	function member(target) {
		return given(target).own + given(target.inner).other;;
	}
	say(1, member({ own: 3, inner: 1 }), 2);
})();
say(say((function (options) {
	return { x: (say(1), options.x), y: options.y };
})({ x: 1, y: 2 })));
say(say((function (options) {
	return { x: say, y: options.y };
})({ get y() {
	return 1;
} })).y);
function describes(option, parent) {
	return [given(1), option.label].concat(option.tags);
}
function printsDescription() {
	const option = { label: 1, tags: 1 };
	const description = describes(option, parent);
}
function keepsRest(first, second, ...rest) {
	say(1);
	say(2);
}
keepsRest({ in: 0 }, 1, 2);
function record(kind, id, label, data, extra, meta) {
	return { kind, id, label, data, extra, meta };
}
function build(key, value) {
	return record(9, key, undefined, value, say("extra"));
}
function assign(target, key, value) {
	target[key] = value;
}
assign(say({}), given("k"), given(1));
say({ p: say, p: given }.p(1));
selects().next();
selectsMember();
selectsOther();
selectsCall();
say(build(1, 2).kind);
let replaced = 0;
function assignsOther(target, key, value) {
	replaced = value;
}
assignsOther(say(1), given(1), given(2));
function selectsUnused() {
	function select() {
		const make = (key) => (data) => data[key];
		const read = make(1);
		const value = read({ item: say });
	}
}
function selectsConstant() {
	const createSelector = (key) => (data) => say;
	var selector = createSelector(1);
	console.log(typeof selector({ value: say }));
}
selectsConstant();
say(say(function(options) { return { x: say, y: options.say };; }({ get say() { } })));
