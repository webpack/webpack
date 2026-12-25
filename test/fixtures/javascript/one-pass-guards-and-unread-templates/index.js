var log = [];
var watched = {
	toString: function () {
		log.push("toString");
		return "text";
	}
};
var none;

// Nobody reads these: a branch picked by `watched` never converts it.
`${watched ? 1 : 2}`;
`${watched ? 1 : 2}${watched}`;

function guards(first, second, third) {
	if (!first) second = "set";
	if (first) {
		if (third) second = "both";
	}
	(!first && !second && !third) || log.push("ran");
	return second;
}
log.push(guards(0, 1, 1), guards(1, 1, 1), guards(1, 2, 0), guards(0, 0, 0));

function exits(value) {
	for (var i = 0; i < 3; i++)
		if (value === i) return "found";
		else if (value > 2) log.push(i);
	return "none";
}
log.push(exits(1), exits(3), none != null ? none : "nothing");

function made() {
	let kept;
	kept = [];
	kept.push(typeof kept);
	return [] + typeof kept;
}
log.push(made());

console.log(log.join());
