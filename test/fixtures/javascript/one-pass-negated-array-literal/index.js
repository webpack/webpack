var log = [];
function foo() {
	log.push("foo");
	return 0;
}
console.log(![1, foo()], ![1, foo(), 2]);
var read = ![2, foo()];
console.log(read, ![foo()]);
console.log(![1, , foo()], ![...log, foo()]);
![1, foo()];
if (![1, foo()]) console.log("never");
console.log(log.join());
