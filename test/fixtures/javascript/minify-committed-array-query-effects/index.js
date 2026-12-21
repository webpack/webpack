var events = [];
function step() {
	events.push("left");
	return 4;
}
var list = [step(), 5];
console.log([...list, 2][1], events.join());
