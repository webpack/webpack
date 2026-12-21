(function () {
	console.log("callee-reference");
	var o = {
		p: function () {
			return { a: 1 };
		}
	};
	try {
		o.p().a(console.log("argument"));
	} catch (e) {
		console.log(e.name);
	}
})();

(function () {
	console.log("construct-reference");
	var o = {
		p: function () {
			return { a: 1 };
		}
	};
	try {
		new (o.p().a)(console.log("argument"));
	} catch (e) {
		console.log(e.name);
	}
})();

(function () {
	console.log("tag-reference");
	var o = {
		p: function () {
			return { a: 1 };
		}
	};
	try {
		o.p().a`tag${console.log("substitution")}`;
	} catch (e) {
		console.log(e.name);
	}
})();

(function () {
	console.log("delete-reference");
	var o = {
		p: function () {
			return { a: 1 };
		}
	};
	console.log(delete o.p().a);
})();

(function () {
	console.log("update-reference");
	var o = {
		p: function () {
			return { a: 1 };
		}
	};
	console.log(++o.p().a);
})();

(function () {
	console.log("assignment-reference");
	var o = {
		p: function () {
			return { a: 1 };
		}
	};
	console.log((o.p().a = 3));
})();
