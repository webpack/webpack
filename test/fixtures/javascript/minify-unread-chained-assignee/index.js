// TypeScript's ES2019-or-lower output for `world.native?.remove(body)`,
// unread where an early return folds the statements into a sequence.
function detach(world, body) {
	var _a;
	if (!world.added) {
		return false;
	}
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.remove(body);
	return true;
}

function readSize(world) {
	var _a;
	if (!world.added) {
		return false;
	}
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.size;
	return true;
}

function detachFound(world, body) {
	var _a;
	if (!world.added) {
		return false;
	}
	(_a = world.find()) === null || _a === void 0 ? void 0 : _a.remove(body);
	return true;
}

function detachLoose(world, body) {
	var _a;
	if (!world.added) {
		return false;
	}
	(_a = world.native) == null ? void 0 : _a.remove(body);
	return true;
}

var removed = [];
var native = {
	size: 1,
	remove: function (body) {
		removed.push(body);
	}
};
var present = {
	added: true,
	native: native,
	find: function () {
		return native;
	}
};
var missing = {
	added: true,
	native: null,
	find: function () {
		return undefined;
	}
};
console.log(
	detach(present, 1),
	detach(missing, 2),
	detach({ added: false }, 3),
	readSize(present),
	readSize(missing),
	detachFound(present, 4),
	detachFound(missing, 5),
	detachLoose(present, 6),
	detachLoose(missing, 7)
);
console.log(removed.join());
