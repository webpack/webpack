var log = [];
function make() {
	log.push("make");
	return { x: () => 1, y: () => 2 };
}
function returned(build) {
	var made, alias;
	return (made = build()), (alias = made), alias.x() + alias.y();
}
function thrown(build) {
	var made;
	try {
		throw ((made = build()), made.x());
	} catch (error) {
		return error;
	}
}
function tested(build) {
	var made;
	if (((made = build()), made.y() > 1)) log.push("tested");
	return made.x();
}
console.log(returned(make), thrown(make), tested(make), log.join());
