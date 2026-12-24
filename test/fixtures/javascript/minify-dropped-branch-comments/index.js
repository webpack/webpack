// A branch or a loop's body leaving only its comment.
if (a) {
	console.log(1);
	(() => {})();
	/*! branch */ console.log(2);
} else console.log(3);
for (; run(1); ) run(2);
if (a) for (; run(3); ) /*! body */ console.log(4);
else run(4);
run(5);
/*! list */ !console.log(5);
run(6);
var first = run(7);
/*! declarations */ console.log(6);
var second = run(8);
(function () {
	label: var unread = void console.log(run(9));
	run(10);
})();
// A `switch` left with only what it tests is the branch.
if (a)
	switch (run(11)) {
		case 1:
			!console.log(6);
			break;
		default:
			!console.log(7);
	}
else run(12);
