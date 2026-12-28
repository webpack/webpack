var values = [];
values.push(function (value) {
	return /*! retained scalar return */ value + "000";
}(1));
console.log(values.join("|"));
