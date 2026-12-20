function fail(error, end, location) {
	error.pos = end;
	error.loc = location;
	error.raisedAt = this.pos;
	throw error;
}
var marker = {}, holder = { pos: 3, fail: fail };
try { holder.fail(marker, 1, 2); } catch (error) {
	console.log(error === marker, error.pos, error.loc, error.raisedAt);
}
