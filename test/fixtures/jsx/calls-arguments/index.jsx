function load() {
	return class {
		[(<arguments.a />)] = function () {
			return <arguments.b />;
		};
		c(d = <arguments.e />) {
			return () => <arguments.f />;
		}
	};
}
const outside = <arguments.g />;
