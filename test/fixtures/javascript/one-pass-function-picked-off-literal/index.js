function later(run) {
	run();
}
later({ done: () => console.log("arrow") }.done);
later({ done: function () { console.log(typeof this); } }.done);
later({ done: function named() { console.log("named"); } }.done);
console.log({ read: () => 1 }.read.name);
var assigned;
assigned = { read: () => 2 }.read;
console.log(assigned(), assigned.name);
function returned() {
	return { read: () => 3, other: 4 }.read;
}
console.log(returned()());
console.log({ method() { return this.value; }, value: 5 }.method());
new ({ make: function () { console.log("made"); } }.make)();
var opened = { read: function () { return 6; } }.read;
console.log(opened());
