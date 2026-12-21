const log = [];
let count = 0;
const next = () => " x" + count++ + " ";

(function () {
	// declared before the function passing it what a `const` holds
	function clean(value) {
		return (value || "").trim();
	}
	globalThis.replaced = function (read) {
		const raw = read();
		return clean(raw.replace(/x/g, "y"));
	};

	// one value holds another, an alias of it between them
	function chained(value) {
		return (value || "").trim();
	}
	globalThis.chain = function (read) {
		const first = read();
		const second = first.concat("!");
		const alias = second;
		return chained(alias.concat("?"));
	};

	// the argument of a call passed to another
	function outer(value) {
		return value.concat("o");
	}
	function inner(value) {
		return value.concat("i");
	}
	globalThis.nested = function (read) {
		const raw = read();
		return outer(inner(raw.trim()));
	};

	// functions moved to the read calling them, declared before and after
	function called(value) {
		return (value || "").trim();
	}
	globalThis.moved = function (read) {
		const twice = function (text) {
			for (let i = 0; i < 2; i++) text += i;
			return text;
		};
		return called(twice(read()));
	};
	globalThis.movedBefore = function (read) {
		const twice = (text) => {
			for (let i = 0; i < 2; i++) text += i;
			return text;
		};
		return calledAfter(twice(read()));
	};
	function calledAfter(value) {
		return (value || "").trim();
	}
	function member(value) {
		return (value || "").trim();
	}
	globalThis.movedMember = function (read) {
		const object = {
			twice: function (text) {
				for (let i = 0; i < 2; i++) text += i;
				return text;
			},
			size: 2
		};
		return member(object.twice(read()) + object.size);
	};
	function declared(value) {
		return (value || "").trim();
	}
	globalThis.movedDeclaration = function (read) {
		function twice(text) {
			for (let i = 0; i < 2; i++) text += i;
			return text;
		}
		return declared(twice(read()));
	};

	log.push(replaced(next), chain(next), nested(next));
	log.push(moved(next), movedBefore(next), movedMember(next));
	log.push(movedDeclaration(next));
})();

console.log(log.join());
