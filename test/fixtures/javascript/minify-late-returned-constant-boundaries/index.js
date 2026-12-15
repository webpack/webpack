function beforeDeclaration() {
	try {
		console.log(value);
	} catch (error) {
		console.log(error.name);
	}
	const value = (() => {
		let x = 1;
		switch (x) {
			case x:
				async function x() {}
		}
		return x;
	})();
	return value;
}
function nestedReader() {
	function read() { return value; }
	try {
		console.log(read());
	} catch (error) {
		console.log(error.name);
	}
	const value = (() => {
		let x = 1;
		switch (x) {
			case x:
				async function x() {}
		}
		return x;
	})();
	return read();
}
const effectful = (() => {
	console.log("initializer");
	return 2;
})();
console.log(effectful, beforeDeclaration(), nestedReader());
try {
	const throwing = (unused => 3)(missingArgument);
	console.log(throwing);
} catch (error) {
	console.log(error.name);
}
const callee = (console.log("callee"), () => 4)();
console.log(callee);
function commentedDelete() {
	const value = (() => {
		let x = 1;
		switch (x) {
			case x:
				async function x() {}
		}
		return x;
	})();
	return delete /* keep */ value;
}
console.log(commentedDelete());
function duringInitializer() {
	const value = (() => {
		read();
		return 1;
	})();
	function read() { console.log(value); }
	return value;
}
try {
	duringInitializer();
} catch (error) {
	console.log(error.name);
}
