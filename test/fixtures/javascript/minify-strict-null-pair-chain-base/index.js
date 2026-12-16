function read(input) {
	console.log("read");
	return input;
}
function first(input) {
	var value = read(input).team;
	return value === null || value === void 0 ? void 0 : value.id;
}
function reversed(input) {
	var reverseValue = read(input).team;
	return void 0 !== reverseValue && null !== reverseValue ? reverseValue.id : void 0;
}
function computed(input) {
	var item = read(input).team;
	return item === null || item === void 0 ? void 0 : item[(console.log("key"), "id")];
}
function captured(input) {
	var held = read(input).team;
	var later = () => held;
	return [held === null || held === void 0 ? void 0 : held.id, later()];
}
function different(input, other) {
	var left = read(input).team;
	var right = read(other).team;
	return left === null || right === void 0 ? void 0 : left.id;
}
function bare(input) {
	var method = read(input).method;
	return (method === null || method === void 0 ? void 0 : method)();
}
const object = { team: { id: 7 } };
console.log(first(object), first({ team: null }), first({ team: void 0 }));
console.log(reversed(object), reversed({ team: null }), reversed({ team: void 0 }));
console.log(computed(object), computed({ team: null }));
console.log(captured(object)[0], captured({ team: null })[1]);
console.log(different(object, { team: void 0 }), different(object, object));
console.log(bare({ method() { "use strict"; return this === void 0; } }));
try {
	bare({ method: null });
} catch (error) {
	console.log(error.name);
}
