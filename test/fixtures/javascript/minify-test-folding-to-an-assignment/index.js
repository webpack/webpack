// What a test folds to, an assignment, takes the parentheses it needs.
var log = [];
function make(value) {
	log.push("make");
	return value ? "made" : value === 0 ? 1 : value;
}
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function other(value) {
	log.push("other" + String(value));
	return false;
}
function both(value) {
	var made;
	if (true && (made = make(value))) hit(made);
	else other(made);
}
function either(value) {
	var made;
	if (false || (made = make(value))) hit(made);
	else other(made);
}
function nullish(value) {
	value = make(value);
	if (!(value ?? 0)) other(value);
	else hit(value);
}
function truthy(value) {
	value = make(value);
	if (!!!!value) hit(value);
}
function returns(value) {
	value = make(value) + 1;
	return !(value ?? 0);
}
function loops(value) {
	var turns = 0;
	for (; (value = make(value)) && true; ) {
		if (turns++ > 1) break;
		hit(value);
	}
	return value;
}
function kept(value) {
	return !(!(value === null) && 1);
}
function alike(value) {
	return !(typeof value === "object" ? !(value === null) : !(value === null));
}
function branch(value) {
	if (log.length > 40) other(value);
	else if (((value = make(value)) || 1) && (value = make(value))) hit(value);
}
function mixed(value) {
	var one = 1;
	value = make(value) ?? one;
	!value || (one === 0 && hit(value));
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(both(value)));
	log.push(String(either(value)));
	log.push(String(nullish(value)));
	log.push(String(truthy(value)));
	log.push(String(returns(value)));
	log.push(String(loops(value)));
	log.push(String(kept(value)));
	log.push(String(alike(value)));
	log.push(String(branch(value)));
	log.push(String(mixed(value)));
});
console.log(log.join());
