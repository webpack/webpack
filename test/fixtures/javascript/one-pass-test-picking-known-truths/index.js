var log = [];
function picked(flag) {
	if (flag ? 1 : 0) log.push("one");
	if (flag ? "" : "set") log.push("empty");
}
function looped(count) {
	while (count > 0 ? true : 0) count--;
	return count;
}
function called(flag) {
	if (flag ? log.push("ran") : 0) log.push("after");
}
picked(true);
picked(0);
called(true);
console.log(looped(3), log);
