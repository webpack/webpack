var next = 0;
function read() {
	return ++next;
}

function plainWrites(input) {
	var value = input();
	var other = input();
	var untouched = input();
	console.log(value, other, untouched);
	value = input();
	other = input();
	console.log(other);
	value = input();
	other = input();
}

function capturedWrites(input) {
	var value = input();
	var other = input();
	function take() {
		return value;
	}
	console.log(other);
	value = input();
	other = input();
	return take;
}

function lexicalWrites(input) {
	let value = input();
	let other = input();
	const take = () => value;
	console.log(other);
	value = input();
	other = input();
	return take;
}

function loopWrites(input) {
	var value = input();
	for (var i = 0; i < 2; i++) {
		console.log(value);
		value = input();
	}
}

function staticWrites(input) {
	return class {
		static {
			var value = input();
			var other = input();
			console.log(value, other);
			value = input();
			other = input();
		}
	};
}

function parameterWrites(value = read()) {
	var value;
	console.log(value);
	value = read();
}

plainWrites(read);
console.log(capturedWrites(read)());
console.log(lexicalWrites(read)());
loopWrites(read);
console.log(typeof staticWrites(read));
parameterWrites();
