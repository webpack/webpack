// A key folded from parts is the property a `.` names, so it takes its new name.
function read(suffix) {
	const key = "first" + "Name";
	const o = { firstName: 1, lastName: 2, [key + "s"]: 3 };
	const { ["last" + "Name"]: last } = o;
	o["first" + "Name"] += suffix;
	return [o[key], o.firstName, o.firstNames, o.lastName, last];
}
console.log(read(4).join());
