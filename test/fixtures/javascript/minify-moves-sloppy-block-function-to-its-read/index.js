var cases = {
	inBlock: function () {
		{
			const a = g();
			a.x = a;
			return a.x === a;
			function g() {
				return {};
			}
		}
	},
	inCatch: function () {
		try {
			throw 0;
		} catch (e) {
			function g() {
				return 1;
			}
			return g() + e;
		}
	},
	readOutside: function () {
		{
			function g() {
				return 2;
			}
		}
		return g();
	},
	readBefore: function () {
		var r = typeof g;
		{
			function g() {
				return 3;
			}
		}
		return r + typeof g;
	},
	declaredTwice: function () {
		{
			{
				var r = g();
				function g() {
					return 4;
				}
			}
			function g() {
				return 5;
			}
			return r + g();
		}
	},
	inLoop: function () {
		var out = [];
		for (var i = 0; i < 2; i++) {
			out.push(g());
			function g() {
				return i;
			}
		}
		return out.join();
	}
};
for (var name in cases) console.log(name, cases[name]());
// A script: a sloppy block function is Annex B's only there.
console.log(delete name);
