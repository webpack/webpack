var write = console.log;
console.log = function (record) {
	write(JSON.stringify(record));
};
