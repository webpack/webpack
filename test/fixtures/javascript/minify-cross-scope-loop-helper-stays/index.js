"use strict";
export function formatRows(rows) {
	function formatValue(value) {
		return "value:" + value;
	}
	return rows.map(function (values) {
		var output = [];
		for (var index = 0; index < values.length; index++) {
			output.push(formatValue(values[index]));
		}
		return output.join(",");
	});
}
console.log(formatRows([[1, 2], [3]]).join(";"));
