// webpack#24674: the one call of `detach` is written in place.
const removed = [];

function detach(world, body) {
	var _a;
	if (!world.added) {
		return false;
	}
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.remove(body);
	return true;
}

console.log(detach({ added: true, native: { remove: (b) => removed.push(b) } }, "body"), removed);
