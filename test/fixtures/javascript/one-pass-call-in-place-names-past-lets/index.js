function passed(item, other) {
	(function (target) {
		let first = other.read();
		console.log(first, target.value, first);
	})(item);
}
passed({ value: 1 }, { n: 0, read() { return ++this.n; } });
passed({ value: 1 }, { n: 0, read() { return ++this.n; } });
function hidden(item, target) {
	(function (value) {
		let target = value.read();
		console.log(target, value.n, target);
	})(target);
	console.log(item);
}
hidden(1, { n: 0, read() { return ++this.n; } });
hidden(1, { n: 0, read() { return ++this.n; } });
function nested(item, other) {
	if (item) {
		(function (target) {
			let first = other.read();
			{
				let second = other.read();
				console.log(second, target.value, first, second);
			}
		})(item);
	}
}
nested({ value: 2 }, { n: 0, read() { return ++this.n; } });
nested({ value: 2 }, { n: 0, read() { return ++this.n; } });
function inTry(item, other) {
	try {
		(function (target) {
			let first = other.read();
			console.log(first, target.value, first);
		})(item);
	} catch (error) {
		console.log(error.name);
	}
}
inTry({ value: 3 }, { n: 0, read() { return ++this.n; } });
inTry(null, { n: 0, read() { return ++this.n; } });
function besideParams(left, right) {
	(function () {
		let first = right.read();
		console.log(first, left, first);
	})();
}
besideParams(1, { n: 0, read() { return ++this.n; } });
besideParams(1, { n: 0, read() { return ++this.n; } });
function namedAsParam(left, right) {
	(function () {
		let left = right.read();
		console.log(left, left, right.n);
	})();
}
namedAsParam(1, { n: 0, read() { return ++this.n; } });
namedAsParam(1, { n: 0, read() { return ++this.n; } });
function destructured(item, other) {
	(function (target) {
		let { value } = other;
		console.log(value, target.value, value);
	})(item);
}
destructured({ value: 4 }, { value: 5 });
destructured({ value: 4 }, { value: 5 });
function classBeside(left) {
	(function () {
		class Kept {}
		console.log(new Kept() instanceof Kept, left);
	})();
}
classBeside(1);
classBeside(1);
function destructuredBeside(left, right) {
	(function () {
		let [first] = right;
		console.log(first, left, first);
	})();
}
destructuredBeside(1, [6]);
destructuredBeside(1, [6]);
