var log = [];
function run(value) { log.push(value); return value; }
function define(target, list) { target[list[0]] = list[2]; return target; }

// webpack's `export default` of a literal
(function (target) {
	const data = { width: 24, body: "path" };
	const DEFAULT_EXPORT = (data);
	define(target, ["A", 0, DEFAULT_EXPORT]);
	log.push(JSON.stringify(target));
})({});

// a call still runs before what reads it
(function () {
	const made = run("made");
	const alias = made;
	log.push(alias);
})();

// and returned, prints where it is read
const answer = (value) => {
	const result = run(value);
	const alias = result;
	return alias;
};
answer("first");
answer("second");

// aliases of aliases, in one declaration and several
(function () {
	const first = [run("item")], second = first;
	const third = second, fourth = third;
	log.push(fourth.length);
})();

// declared further up than the statement before
(function () {
	const list = [1, 2];
	run("between");
	const alias = list;
	log.push(alias.join());
})();

// an alias beside a declarator that stays
(function () {
	const object = { a: 1 };
	const alias = object, other = run("other");
	log.push(alias.a, other, other);
})();

// a loop's head holds the alias, and its test runs before the read
(function () {
	const limit = run(2);
	for (let i = 0, alias = limit; run(i) < 2; i++) log.push(alias);
	const unread = run("unread");
	for (const alias = unread; log.length < 3;) log.push(alias);
})();

// read twice, or where it would be made again
(function () {
	const twice = run({});
	const alias = twice;
	define(alias, ["a", 0, alias]);
	const kept = {};
	const inner = kept;
	const read = () => inner;
	log.push(read() === read());
})();

// a comment kept on the alias keeps its declaration
(function () {
	const commented = { b: run(2) };
	const /*! kept */ alias = commented;
	log.push(alias.b);
})();

console.log(log.map(String).join());
