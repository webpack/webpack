(function () {
	class Base {}
	class Unused extends (/* unused pure expression or super */ null && (Base) || class {}) {
		constructor() {
			super();
			this.isUnused = true;
		}
	}
	class Nullish extends (null ?? class {}) {}
	class Used extends (/* unused pure expression or super */ null && (Base) || class {}) {
		m() {
			return 1;
		}
	}
	console.log(new Base(), new Used().m());
	class Unknown extends (null || Missing) {}
})();
