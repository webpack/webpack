function install(target, values, extra) {
	if (values) target.push(values[0]);
	if (extra) target.push(extra);
}
const target = [];
install(target, [console.log("first") || 7]);
console.log(target.join());
(function (values) {
	values = console.log("reassigned");
	if (values) console.log(values[0]);
})([1]);
(function (values) {
	arguments[0] = null;
	if (values) console.log(values[0]);
})([2]);
