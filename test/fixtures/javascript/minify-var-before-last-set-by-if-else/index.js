function chosen(flag) {
	var kind, other;
	if (flag) {
		kind = "on";
	} else {
		kind = "off";
	}
	return [kind, other];
}
function readsLater(flag) {
	var kind, other;
	if (flag) {
		kind = other;
	} else {
		kind = "off";
	}
	return [kind, other];
}
function readsEarlier(flag) {
	var first, kind;
	if (flag) {
		kind = first;
	} else {
		kind = "off";
	}
	return [first, kind];
}
console.log(chosen(1), chosen(0), readsLater(1), readsEarlier(1), readsEarlier(0));
