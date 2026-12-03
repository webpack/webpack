function declared(options) {
	const { width, height: tall, depth = 1 } = options;
	return [width, tall, depth];
}
function parameter({ name, list: [first] }) {
	return name + first;
}
let left, right;
({ left, right } = { left: 1, right: 2 });
for (const { key } of [{ key: "a" }]) console.log(key);
const literal = { left, right };
console.log(declared({ width: 2, height: 3 }), parameter({ name: "n", list: [1] }), literal);
