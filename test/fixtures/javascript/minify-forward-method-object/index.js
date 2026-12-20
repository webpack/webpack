let current;
function set(value) {
	current = value;
}
const task = {
	run() { console.log("run"); }
};
try {
	update(task);
} catch {
	current.run();
}
function update(value) {
	const previous = current;
	set(value);
	previous.run();
}
