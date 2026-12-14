{
	let preserved;
	preserved ||= function () {};
	console.log(preserved.name);
}
{
	let preserved = true;
	preserved &&= () => {};
	console.log(preserved.name);
}
{
	let preservedClass;
	preservedClass ??= class {};
	console.log(preservedClass.name);
}
{
	let renamed;
	renamed ||= function () {};
	console.log(typeof renamed);
}

{
	const [preserved = function () {}] = [];
	console.log(preserved.name);
}
{
	let preserved;
	[preserved = () => {}] = [];
	console.log(preserved.name);
}
{
	const [preservedClass = class {}] = [];
	console.log(preservedClass.name);
}

{
	let preserved;
	({ preserved = function () {} } = {});
	console.log(preserved.name);
}
{
	const { preserved = () => {} } = {};
	console.log(preserved.name);
}
{
	let preservedClass;
	({ preservedClass = class {} } = {});
	console.log(preservedClass.name);
}

{
	const getName = function (preserved = function () {}) {
		return preserved.name;
	};
	console.log(getName());
}
{
	const getName = (preserved = () => {}) => preserved.name;
	console.log(getName());
}
{
	const getName = (preservedClass = class {}) => preservedClass.name;
	console.log(getName());
}
