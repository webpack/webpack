// A notice before a statement stays where that prints as another one: a
// declaration nothing reads as its value, a `return` a guard holds.
const log = [];
const note = (value) => {
	log.push(value);
	return value;
};
function declared(a) {
	/*! in a function */
	var unread = note(1);
	if (a) /*! as a branch */ var other = note(2);
	else {
		/*! in a block */
		var third = note(3);
	}
}
function returned(a, b) {
	if (a) /*! before a return */ return note(4);
	return b;
}
function switched(a) {
	switch (a) {
		case 1:
			/*! in a case */
			var unread = note(5);
		default:
			note(6);
	}
}
declared(0);
declared(1);
note(returned(0, 7));
note(returned(1, 7));
switched(1);
console.log(log.join());
