(() => {
	const createCounter = () => {
		let count = 0;
		return (step) => (count += step);
	};
	const announce = () => {
		console.log("static block");
	};
	new (class Outer {
		inner = new (class Inner {
			[createCounter()(1)]() {
				console.log("key");
			}
		})();
	})();
	class Holder {
		static {
			announce();
		}
	}
	try {
		new (class Early {
			[later()]() {}
		})();
	} catch (error) {
		console.log(error.name);
	}
	const later = () => "late";
	console.log(typeof Holder);
})();
