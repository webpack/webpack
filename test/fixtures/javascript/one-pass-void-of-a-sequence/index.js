var calls = [];
function run(name) {
	calls.push(name);
	return name;
}
var a = { b: 1 };
var plain = void (run("plain"), 0);
var guarded = typeof void (a && a.b, 0);
var many = void (run("first"), run("second"), "last");
var assigned = void (a = run("assigned"), 1);
var chosen = void (run("test") ? 1 : run("other"), null);
function* generate() {
	calls.push(void (yield 1, 2));
}
var iterator = generate();
iterator.next();
iterator.next("sent");
console.log(plain, guarded, many, assigned, a, chosen, calls);
