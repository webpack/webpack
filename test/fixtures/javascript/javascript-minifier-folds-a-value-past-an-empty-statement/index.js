var cases = {
	concatenated: function () {
		const schema = [console.log("schema")];
		;// ./data.js
		const records = schema.concat(console.log("records"));
		return records.length;
	},
	chained: function () {
		const first = console.log("first");
		;// ./second.js
		const second = console.log("second");
		// ./third.js
		;
		;
		return [first, second];
	},
	guarded: function () {
		const value = [console.log("value")];
		// a statement running code keeps the value where it is
		console.log("between");
		return value.length;
	}
};
for (var name in cases) console.log(name, cases[name]());
console.log(delete name);
