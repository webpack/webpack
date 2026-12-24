var log = [];
function run(callback) {
	callback();
}
function copied(value) {
	const before = value,
		record = { before };
	run(() => {
		value = "after";
	});
	log.push(value);
	return record;
}
function counted(value) {
	var before = value;
	let list = [before];
	value++, log.push(list.join());
	return value;
}
function joined(list) {
	var text = list + "",
		record = { text };
	list.push("later");
	return record;
}
function nested(value) {
	const before = value,
		record = { before };
	let made;
	run(() => {
		value = "nested";
	}),
		(made = record);
	log.push(value);
	return made;
}
console.log(
	copied("copied").before,
	counted(1),
	joined(["joined"]).text,
	nested("first").before,
	log.join()
);
