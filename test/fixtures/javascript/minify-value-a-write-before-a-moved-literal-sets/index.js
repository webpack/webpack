var log = [];
function note(value) {
	log.push(JSON.stringify(value));
	return value;
}
function updated(value) {
	var held = { value },
		list = [held, 1];
	return note("updated"), value++, note(list), value;
}
function assigned(value) {
	let held = { value },
		made = { held };
	return [((value = 5), note(made)), value];
}
function member(value) {
	var held = value.key,
		list = [held, 1];
	return (value.key = "after"), note(list), value.key;
}
updated(1);
assigned(2);
member({ key: "before" });
console.log(log.join());
