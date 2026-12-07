var items = [3, 2, 1];
var total = 0;
function next() {
	return items.pop();
}
var item;
console.log("counting");
while ((item = next()) !== undefined) total += item;
console.log(total);
