// A class runs what it extends, and is made anew by each `new` of it.
const attempt = (run) => {
	try {
		run();
	} catch (error) {
		say(error.name);
	}
};
class Alpha {
	num() {
		;
		;
	}
}
const word = say;
say(1, new Alpha().num(), 2);
class Retained {
	value() {
		return say("kept");
	}
}
say /*! kept */(new Retained().value(), word === say);
function build() {
	let value = say("value");
	return [
		class {
			static made = given("static");
		},
		value
	];
}
build();
attempt(() => {
	class Unread extends (() => 1)() {}
});
attempt(() => {
	class Unread extends [say] {}
});
function buildsNothing() {
	let value = say;
	return [
		class {
			static made = given();
		},
		value
	];
}
buildsNothing();
