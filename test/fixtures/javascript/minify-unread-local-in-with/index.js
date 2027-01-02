// A `with` whose body only reads a local nothing uses runs its object alone;
// a name nothing declares stays, as the object may answer it or it may throw.
var log = [];
function object(name) {
	log.push(name);
	return { missing: 1 };
}
function local(unread) {
	with (object("local")) unread;
}
function undeclared() {
	with (object("undeclared")) missing;
}
local(1);
local(2);
undeclared();
undeclared();
console.log(log.join());
