var cases = {
	inBody: function () {
		const a = g();
		console.log(a);
		return a;
		function g() {
			return 2;
		}
	},
	inBlock: function () {
		{
			const a = g();
			console.log(a);
			return a;
		}
		function g() {
			return 3;
		}
	}
};
for (var name in cases) console.log(name, cases[name]());
console.log(delete name);
