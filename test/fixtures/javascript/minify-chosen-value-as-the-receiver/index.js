function start(root, has) {
	var library;
	root.count++;
	if (has) {
		library = root;
	} else {
		library = root.library = {};
	}
	library.version = "1";
	return library;
}
const first = { count: 0 };
const second = { count: 0 };
console.log(start(first, true) === first, start(second, false) === second.library);
console.log(JSON.stringify([first, second]));
function inside(skip, call, value, make) {
	if (skip) {
	} else if (call) call();
	else {
		if (value) value = make();
		else value = {};
		value.last = 1;
	}
	return value;
}
function nested(skip, value, make) {
	if (skip) make();
	else {
		{
			if (value) value = make();
			else value = {};
			value.last = 1;
		}
	}
	return value;
}
const make = () => ({ made: 1 });
console.log(JSON.stringify([inside(1, 0, 2, make), inside(0, 0, 1, make), inside(0, 0, 0, make), inside(0, make, 3, make)]));
console.log(JSON.stringify([nested(1, 0, make), nested(0, 1, make), nested(0, 0, make)]));
