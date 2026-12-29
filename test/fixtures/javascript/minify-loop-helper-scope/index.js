const values = [];
for (var capture = function (index) {
	return { read: () => index };
}, index = 0; index < 3; index++) {
	var item = capture(index);
	values.push(item.read);
}
console.log(values.map(read => read()).join());
