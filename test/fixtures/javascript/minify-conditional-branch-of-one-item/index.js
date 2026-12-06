var log = [];
function nothing() {}
function tag(strings) {
	log.push(strings[0]);
}
function run(flag) {
	if (flag) nothing(), tag`on`;
	else nothing(), tag`off`;
}
run(1);
run(0);
console.log(log.join());
