var once = {
	list: [1, 2],
	show: function (value) {
		console.log("once", value.length);
	}
};
once.show(once.list);
var twice = { item: { n: 1 } };
console.log(twice.item === twice.item);
var looped = { box: [0] };
var boxes = [];
for (var i = 0; i < 2; i++) boxes.push(looped.box);
console.log(boxes[0] === boxes[1]);
var mutated = { bag: { count: 0 } };
function bump(bag) {
	bag.count++;
	return bag.count;
}
console.log(bump(mutated.bag));
var nested = { data: [3] };
function later() {
	return nested.data;
}
console.log(later() === later());
var pair = { arr: [1] };
function same(a, b) {
	return a === b;
}
console.log(same(pair.arr, pair.arr));
