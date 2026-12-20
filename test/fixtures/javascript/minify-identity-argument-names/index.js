(() => {
	function identity(value) {
		return value;
	}
	const define = (value) => value;
	const component = identity({
		setup(props) {
			const size = Math.abs(props);
			return size > 3 && size < 9 ? "in" : "out";
		}
	});
	const options = define({
		base: { compute: (n) => n * 30 },
		derived: {
			compute: (n) => {
				const base = options.base.compute(n);
				return base >= 100 && base <= 199 ? 3 : 2;
			}
		}
	});
	const list = identity([
		(n) => {
			const twice = n * 2;
			return () => twice + twice;
		}
	]);
	const extra = identity(
		{
			run(n) {
				const before = Math.floor(n);
				n++;
				return before + n;
			}
		},
		{ unread: true }
	);
	console.log(
		component.setup(5),
		component.setup(1),
		options.derived.compute(5),
		options.derived.compute(1),
		list[0](2)(),
		extra.run(2.5)
	);
})();
