// A comment that prints stays with the statement, case or call it stands
// beside, which then joins or drops less.
class Retained {
	value() {
		return say(1);
	}
}
const word = given;
say /*! kept */(new Retained().value(), 2);
say(new // kept
(new // kept too
Object(say(1)).constructor
)(1));
function early(value) {
	switch (say) {
		case say: {
			if (value) break;
			say(1); // kept
			break;
		}
	}
}
function earlyOfGiven(value) {
	switch (value) {
		case value: {
			if (say(value)) break;
			value; // kept
			;
			break;
		}
	}
}
function branches(direct) {
	if (direct) /* kept */ say(1);
	else {
		current = say(2);
		if (!say(0)) say(3);
		{
			let inner = say(4);
		}
	}
}
var current;
function* takesCase() {
	{
		switch (1) {
			case 1:
			default:
				;
		}
		/*! kept */
	};
}
early(0);
early(1);
earlyOfGiven(0);
branches(0);
branches(1);
takesCase().next();
