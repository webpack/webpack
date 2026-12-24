// A branch, a case or a body whose one statement printing is a comment.
if (a()) {
	(function () {})();
	/*! branch */ 0;
}
for (; run(1); ) run(2);
if (a()) run(3);
else {
	(() => 0)();
	/*! else */ 0;
}
for (; run(4); ) run(5);
switch (a()) {
	case 0:
		(() => 0)();
		/*! case */ 0;
		break;
	default:
		run(6);
}
switch (a()) {
	case b:
		run(7);
		/*! ending */ break;
	default:
		run(8);
}
/*! block */ try {
} finally {
}
run(11);
var one;
/*! names */ var two;
if (a()) {
	if (0);
	else {
		/*! empty */ ;
	}
}
run(12);
