function queue(data, values) {
	if (values) {
		if (data)
			if (Array.isArray(data)) values = data;
			else values.push(data);
		return values;
	}
}
console.log(queue(7, [1]), queue([2], [1]), queue(0, [1]), queue(7, null));
console.log(queue(8, [3]));
