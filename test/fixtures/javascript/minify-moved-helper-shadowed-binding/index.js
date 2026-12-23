function setup(box) {
	var read = () => box.value;
	function make(options = {}) {
		return { ...options, value: read() };
	}
	return function use(options) {
		const read = box.other;
		return { ...make(options), other: read };
	};
}
const use = setup({ value: 3, other: 4 });
console.log(JSON.stringify(use({ flag: true })), use().value);
