it("should keep inferred names from logical assignments", () => {
	{
		let preserved;
		preserved ||= function () {};
		expect(preserved.name).toBe("preserved");
	}
	{
		let preserved = true;
		preserved &&= () => {};
		expect(preserved.name).toBe("preserved");
	}

	let preservedClass;
	preservedClass ??= class {};
	expect(preservedClass.name).toBe("preservedClass");
});

it("should keep a function name from an array default", () => {
	const [preserved = function () {}] = [];
	expect(preserved.name).toBe("preserved");
});

it("should keep an arrow name from an array default", () => {
	let preserved;
	[preserved = () => {}] = [];
	expect(preserved.name).toBe("preserved");
});

it("should keep a class name from an array default", () => {
	const [preservedClass = class {}] = [];
	expect(preservedClass.name).toBe("preservedClass");
});

it("should keep a function name from an object default", () => {
	let preserved;
	({ preserved = function () {} } = {});
	expect(preserved.name).toBe("preserved");
});

it("should keep an arrow name from an object default", () => {
	const { preserved = () => {} } = {};
	expect(preserved.name).toBe("preserved");
});

it("should keep a class name from an object default", () => {
	let preservedClass;
	({ preservedClass = class {} } = {});
	expect(preservedClass.name).toBe("preservedClass");
});

it("should keep a function name from a parameter default", () => {
	function getName(preserved = function () {}) {
		return preserved.name;
	}
	expect(getName()).toBe("preserved");
});

it("should keep an arrow name from a parameter default", () => {
	const getName = (preserved = () => {}) => preserved.name;
	expect(getName()).toBe("preserved");
});

it("should keep a class name from a parameter default", () => {
	const getName = (preservedClass = class {}) => preservedClass.name;
	expect(getName()).toBe("preservedClass");
});
