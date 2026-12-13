var log = [];
function Made() {
	this.made = true;
}
function plain(holder) {
	let made = holder.make;
	return new (0, made)();
}
function chained(holder) {
	let made = holder?.make;
	return new (0, made)();
}
const box = { size: 42 };
const text = box.size?.toString();
log.push(plain({ make: Made }).made, chained({ make: Made }).made, text);
console.log(log.join());
