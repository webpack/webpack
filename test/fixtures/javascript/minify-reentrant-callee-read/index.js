const report = console.log.bind(console);
let reentered = false;
Object.defineProperty(console, "log", {
	get: function observe() {
		if (!reentered && observe.caller) {
			reentered = true;
			observe.caller(2);
		}
		return report;
	}
});

function read() {
	return first + second;
}

let first, second;
const run = (value) => {
	first = "A";
	second = value;
	console.log(read());
};
run(1);
run(2);
