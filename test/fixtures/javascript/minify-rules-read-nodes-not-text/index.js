const seen = [];
const log = (...values) => seen.push(values.join());
const tag = (strings) => strings[0];
// A string or a comment spelling a keyword is none: go with this, super.
let level;
function setLevel() {
	level = 5;
}
setLevel();
log(level, (() => level)(), "go with me", "use asm");
// Shared tails, however spaced or quoted, and holding a URL or a template.
function spaced(c) {
	if (c) {
		log("a");
		log(1, 2);
	} else {
		log("b");
		log( 1, 2 );
	}
}
function quoted(c) {
	if (c) {
		log("a");
		log('p');
	} else {
		log("b");
		log("p");
	}
}
function url(c) {
	if (c) {
		log("a");
		log("https://a.b");
	} else {
		log("b");
		log("https://a.b");
	}
}
function template(c) {
	if (c) {
		log("a");
		log(`k${c}`);
	} else {
		log("b");
		log(`k${c}`);
	}
}
// Each site of a tag passes its own strings.
function tagged(c) {
	if (c) {
		log("a");
		log(tag`k`);
	} else {
		log("b");
		log(tag`k`);
	}
}
// Tails differing in a flag, a kind, an operator, a hole or a count stay apart.
function apart(c, o) {
	if (c) {
		log("a");
		log(o?.p, [, 1], c + 1, `a${c}`);
	} else {
		log("b");
		log(o.p, [0, 1], c - 1, `b${c}`);
	}
	if (c) {
		log("a");
		log([, 1]);
	} else {
		log("b");
		log([0, 1]);
	}
	if (c) {
		log("a");
		log(1);
	} else {
		log("b");
		log(1, 2);
	}
	if (c) {
		log("a");
		log(`a${c}`);
	} else {
		log("b");
		log(`b${c}`);
	}
}
function chosen(c) {
	let r;
	if (c) {
		r = log( "x" );
	} else {
		r = log("x");
	}
	return r;
}
for (const c of [true, false]) {
	spaced(c);
	quoted(c);
	url(c);
	template(c);
	tagged(c);
	apart(c, { p: 1 });
	log(chosen(c));
}
class Link {
	href() {
		return "https://a.b";
	}
}
const links = [Link];
log(new links[0]().href());
function run(value) {
	function method(a) {
		log("this", a);
		log(a);
	}
	const holder = { method: method };
	holder.method(value);
}
run(3);
run(4);
console.log(seen.join(";"));
