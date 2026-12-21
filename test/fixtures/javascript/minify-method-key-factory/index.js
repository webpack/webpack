const makeKey = () => {
	let count = 0;
	return () => ++count;
};
class Container {
	inner = new class {
		[makeKey()()]() { return 42; }
	}();
}
for (let index = 0; index < 2; index++) console.log(new Container().inner[1]());
