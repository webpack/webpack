// A function called in place prints as what it returns once the edits after
// printing leave it one value, its arguments constants or names nothing sets.
var log = [];
var holder = {
	method() {
		return this === holder;
	},
	key: 1
};
var fixed = { b: 2 };
var later = 1;
function setLater() {
	later = 2;
}
function values(given) {
	var unread;
	log.push(
		(function () {
			return 1;
		})(),
		(function () {})(),
		(function (t) {
			return typeof t.b;
		})(fixed),
		(function (t) {
			return setLater(), t;
		})(later),
		(function (t, u) {
			return t + u;
		})(given, 3)
	);
}
function guards() {
	log.push(
		(function () {
			return holder.method;
		})()(),
		delete (function () {
			return holder.key;
		})(),
		((function () {
			return holder.method;
		})())()
	);
	try {
		log.push(
			typeof (function () {
				return missingName;
			})()
		);
	} catch (error) {
		log.push(error.name);
	}
}
function binds() {
	return [
		(function () {
			return this;
		})() === undefined,
		(function () {
			return arguments.length;
		})(),
		(function () {
			return eval("typeof arguments");
		})()
	];
}
var await = "a";
async function keywords() {
	return (function () {
		return await;
	})();
}
values(4);
guards();
log.push(binds().join());
keywords().then((value) => console.log(log.join(), value));
