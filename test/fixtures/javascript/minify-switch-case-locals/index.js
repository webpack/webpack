// A `let` or `const` one case of a `switch` alone names goes as a block's
// does; one another case, its test or a function there names stays.
var log = [];
function read(name) {
	log.push(name);
	return name.length;
}
function returned(kind) {
	switch (kind) {
		case 1:
			let once = read("once");
			return once;
		case 2:
			const added = read("added");
			return added + 1;
		case 3:
			let later;
			later = read("later");
			return later;
		case 4:
			let again = read("first");
			again = read("second!");
			return again;
		default:
			return 0;
	}
}
function branches(kind) {
	switch (kind) {
		case 1:
			let twice = read("twice");
			log.push(twice, twice);
			break;
		default:
			const other = read("other!");
			log.push(other, other);
	}
}
function shared(kind) {
	try {
		switch (kind) {
			case 1:
				let crossed = read("crossed");
				return crossed;
			case 2:
				return crossed;
			case 3:
				return called();
			case 4:
				let held = 5;
				function called() {
					return held;
				}
				return called();
		}
	} catch (error) {
		return error.name;
	}
}
function tested(kind) {
	try {
		switch (kind) {
			case own:
				let own = read("own");
				return own;
		}
	} catch (error) {
		return error.name;
	}
}
function unread(kind) {
	switch (kind) {
		case 1:
			let value = read("a");
			break;
		default:
			value = read("bb");
	}
}
function known() {
	switch (2) {
		case 1:
			let gone = read("gone");
			log.push(gone, gone);
			break;
		case 2:
			let kept = read("kept");
			log.push(kept, kept);
	}
}
for (var kind = 1; kind < 6; kind++) {
	log.push(returned(kind), shared(kind), tested(kind));
	branches(kind);
}
unread(1);
known();
known();
console.log(log.join());
