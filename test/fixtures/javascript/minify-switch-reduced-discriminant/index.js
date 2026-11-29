function conditional(count) {
	function value() {
		return count-- > 0 ? 10 : -0;
	}
	switch (value()) {
		case true:
			return "ran";
	}
	return "skipped";
}

function logical(count) {
	function value() {
		return count > 0 || true;
	}
	switch (value()) {
		case true:
			return "ran";
	}
	return "skipped";
}

function assigned() {
	var result;
	function value() {
		return (result = true);
	}
	switch (value()) {
		case true:
			return "ran";
	}
	return "skipped";
}

function onRight(count) {
	function value() {
		return count-- > 0 ? 10 : -0;
	}
	switch (true) {
		case value():
			return "ran";
	}
	return "skipped";
}

function withDefault(count) {
	function value() {
		return count-- > 0 ? 10 : -0;
	}
	switch (value()) {
		case true:
			return "ran";
		default:
			return "skipped";
	}
}

function updated(count) {
	function value() {
		return count--;
	}
	switch (value()) {
		case 1:
			return "ran";
	}
	return "skipped";
}

function sequenced(count) {
	function value() {
		return (count--, 1);
	}
	switch (value()) {
		case 1:
			return "ran";
	}
	return "skipped";
}

function withPrefix(count) {
	function value() {
		count--;
		return count > 0 ? 1 : 2;
	}
	switch (value()) {
		case 1:
			return "ran";
	}
	return "skipped";
}

console.log(conditional(60));
console.log(logical(60));
console.log(assigned());
console.log(onRight(60));
console.log(withDefault(60));
console.log(updated(2), sequenced(2));
console.log(withPrefix(2), withPrefix(1));

(function () {
	function matchBits(n) {
		function value() {
			return n & 10;
		}
		switch (value()) {
			case 2:
				return "match";
		}
		return "miss";
	}

	console.log(matchBits(2), matchBits(4));
})();

(function () {
	function matchBoolean(n) {
		function value() {
			return n === 10;
		}
		switch (false) {
			case value():
				return "match";
			default:
				return "miss";
		}
	}

	console.log(matchBoolean(1), matchBoolean(10));
})();
