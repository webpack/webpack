// A computed key or a comment in a pattern stays where it is.
let target, later = {};
({ [say]: target } = { [1]: 1 });
while (given(0)) ;
let { [7 in later]: first } = say({ false: 1 });
let second = 4;
({ [1 > second]: target } = { [1]: 1 });
const {
	_, // kept
	bar = 1
} = say({}) /* comments */ /* RestElement */
const {
	// kept
	...rest
} = say({ own: 1 })
// after
say(first, target, bar, rest);
try {
} catch (error) {
	var error;
	var { own } = given;
}
function takes() {
	{
		{
			; /* kept */
		}
		/* kept too */
	}
}
function* takesCase() {
	{
		switch (1) {
			case 1:
			default:
				;
		}
		/* kept */
	}
}
takes();
takesCase().next();
function empty() {}
switch (1) {
	case (empty(2)):
	case 1:
	default:
	case 1:
	case 1:
		break;
		var unset;
}
