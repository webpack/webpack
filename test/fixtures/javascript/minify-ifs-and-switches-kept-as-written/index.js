// With `evaluate`, `dead_code` and `if_return` off, what an `if` or a `switch`
// around another holds decides which of them joins.
function joinsTests(first, second, third) {
	if (first) if (second) switch (third) { case 1: say("one"); }
}
function joinsSwitches(first, second) {
	if (first)
		switch (second) {
			case 1:
				if (first)
					switch (second) {
						case 1:
							if (first) say("both");
					}
		}
}
function defaultInside(first, second) {
	if (first)
		switch (second) {
			case 1:
				if (first)
					switch (1) {
						case 1:
						default:
					}
		}
}
function labelHoldsNothing(first, second) {
	if (first) if (say(second)) unused: ;
}
function scopedCase(value) {
	switch (value) {
		case 1: {
			let held = say("held");
			given(held, held);
			break;
		}
	}
}
function readsUnset() {
	var missing;
	if (missing) return missing.value;
	say("unset");
}
function branchOfStatements(direct) {
	var current;
	if (direct) /* kept */ say("direct");
	else {
		current = say("set");
		if (!current) say("never");
		{
			let inner = say("inner");
		}
	}
}
function sameLabel(list) {
	twice: for (; list; list = nothing) {
		(() => {
			twice: if (list) for (const item of list) if (item) break twice;
			say("left");
		})();
	}
}
function leavesBlock(value) {
	switch (value) {
		case 1: {
			if (say("break before the last")) break;
			say("never"); // kept
			break;
		}
	}
}
label: 1;
for (var start = say("start") in (joinsTests.stored = nothing, {})) ;
joinsTests(1, 1, 1);
joinsTests(1, 0, 1);
joinsSwitches(1, 1);
defaultInside(1, 1);
labelHoldsNothing(1, 1);
scopedCase(1);
readsUnset();
branchOfStatements(0);
branchOfStatements(1);
sameLabel([1]);
leavesBlock(1);
function sameLabelTested(list) {
	twice: for (; list; list) {
		(() => {
			twice: if ((item) => item) {
				for (const item of list) if (list) break twice;
			}
		})();
	}
}
