var object = {
	get method() {
		trace.push("get method");
		return function() { return this === object; };
	},
	get tail() {
		trace.push("get tail");
		return function() { return this === object; };
	}
};
console.log(f(true), f(false), methods(true, object), methods(false, object));
console.log(lexical(true), lexical(false), finalized(true), finalized(false));
console.log(trace.join(","));
