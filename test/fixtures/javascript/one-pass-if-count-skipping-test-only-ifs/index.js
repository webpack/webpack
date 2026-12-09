var foo = 1;
var log = [];
function bar() {
	log.push("bar");
}
function check() {
	log.push("check");
	return foo;
}
if (foo) bar();
if (!foo);
else bar();
if (foo);
else bar();
if (check());
else;
console.log(log.join());
