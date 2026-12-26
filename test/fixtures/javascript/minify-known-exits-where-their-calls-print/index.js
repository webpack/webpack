// A call printing as the value a known test picks runs that test first.
const log = [];
function run(value) {
	log.push(value);
}
function returned() {
	if ((run("returned"), 1)) return 1;
	return 2;
}
function other() {
	if ((run("other"), 0)) return "a";
	else return "b";
}
function chained() {
	if ((run("first"), 0)) return "a";
	if ((run("second"), 1)) return "b";
	return "c";
}
console.log(returned(), other(), chained(), log.join());
