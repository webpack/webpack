// A declaration nothing reads runs its value alone, and a statement running
// nothing goes, but where `side_effects` is off.
var log = [];
function run(name) {
	log.push(name);
	return name;
}
function unread() {
	var value = run("unread");
	log.push("after");
}
function looped() {
	for (let index = 0; index < 1; index++) {
		if (typeof outside === "function") break;
	}
	return "looped";
}
unread();
console.log(looped(), log.join());
