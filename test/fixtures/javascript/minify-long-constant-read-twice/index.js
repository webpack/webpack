const log = [];
function twice(list) {
	const size = 123456;
	log.push(size);
	list.push(size);
}
function longer(list) {
	const size = "a much longer constant";
	log.push(size);
	list.push(size);
}
function often(list) {
	const size = 123456;
	log.push(size);
	list.push(size);
	list.push(size);
	list.push(size);
}
const list = [];
twice(list);
longer(list);
often(list);
console.log(log.join(), list.join());
