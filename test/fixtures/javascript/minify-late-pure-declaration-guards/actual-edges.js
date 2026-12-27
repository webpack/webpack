var trace = [];
function readEdges(input) {
	var cell = 1,
		updated = 2,
		written = 0,
		key = "value",
		shadow = 9;
	var holder = { cell, [key]: updated, shadow: 3 };
	written = input;
	updated++;
	function read() {
		return cell + written + updated;
	}
	var [defaulted = cell] = [];
	for (var iteration in { x: 1 }) trace.push(iteration);
	for (var item of [2]) trace.push(item);
	return [read(), holder.cell, holder.value, defaulted, ((value) => value)(3)];
}
trace.push(readEdges(4).join(","));
console.log(trace.join("|"));
