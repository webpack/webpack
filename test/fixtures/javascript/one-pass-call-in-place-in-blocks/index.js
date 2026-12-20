function inTry(item) {
	try {
		(function () {
			let parent = item.value;
			item.value = 2;
			console.log(parent, item.value);
		})();
	} catch (error) {
		console.log("caught");
	}
}
inTry({ value: 1 });
inTry({ value: 1 });
function inFinally(item) {
	try {
		console.log("body");
	} finally {
		(function () {
			let kept = item.value;
			console.log(kept, kept);
		})();
	}
}
inFinally({ value: 3 });
inFinally({ value: 3 });
function inIfElse(flag) {
	if (flag) {
		(function () {
			console.log("first");
			for (var i = 0; i < flag; i++) console.log(i);
		})();
	} else {
		console.log("else");
	}
}
inIfElse(2);
inIfElse(0);
function inIf(flag) {
	if (flag) {
		(function () {
			console.log("first");
			for (var i = 0; i < flag; i++) console.log(i);
		})();
	}
	console.log("after");
}
inIf(2);
inIf(0);
function inLoop(count) {
	while (count--) {
		(function () {
			console.log("one");
			console.log("two");
		})();
	}
}
inLoop(2);
inLoop(2);
function capturedInLoop(values) {
	var readers = [];
	for (var i = 0; i < values.length; i++) {
		var source = values[i];
		(function () {
			var copy = source;
			readers.push(function () {
				return copy;
			});
		})();
	}
	return readers;
}
console.log(capturedInLoop([4, 5]).map((read) => read()));
console.log(capturedInLoop([4, 5]).map((read) => read()));
function unsetInLoop(flags) {
	for (var i = 0; i < flags.length; i++) {
		if (flags[i] !== null) {
			(function () {
				var value;
				if (flags[i]) value = i;
				console.log(value);
			})();
		}
	}
}
unsetInLoop([true, false]);
unsetInLoop([true, false]);
function labeled(flag) {
	block: {
		(function () {
			console.log("labeled");
			if (flag) console.log("flag");
		})();
		if (flag) break block;
		console.log("not broken");
	}
}
labeled(true);
labeled(false);
(function () {
	function moved() {
		let made = make(() => made);
		console.log(typeof made);
	}
	function make(value) {
		return value;
	}
	function movedInBranch(flag, extra) {
		if (flag === "a") {
			moved(extra);
		} else {
			console.log("b");
		}
	}
	movedInBranch("a", 1);
	movedInBranch("b", 1);
	function unused() {
		let ignored = make(1);
	}
	function unusedInBranch(flag, extra) {
		if (flag === "a") {
			unused(extra);
		} else {
			console.log("b");
		}
	}
	unusedInBranch("a", 1);
	unusedInBranch("b", 1);
	function twoStatements() {
		make(1);
		console.log("two");
	}
	function joinedInBranch(flag, extra) {
		if (flag === "a") {
			twoStatements(extra, [extra], { extra });
		} else {
			console.log("b");
		}
	}
	joinedInBranch("a", 1);
	joinedInBranch("b", 1);
	function unsetExtra(flag) {
		if (flag) {
			twoStatements(later);
		}
		let later = 1;
	}
	try {
		unsetExtra(true);
	} catch (error) {
		console.log(error.name);
	}
})();
