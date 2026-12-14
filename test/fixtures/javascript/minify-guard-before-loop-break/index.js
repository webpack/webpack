let i = 0;
while (++i < 8) {
	if (i % 2) if (i > 2) console.log(i);
	if (i === 5) break;
}
console.log(i);
let calls = [];
let count = 0;
while (++count < 7) {
	if (count % 2) if (count < 4) (() => {
		calls.push(count);
		calls.push(-count);
	})();
	if (count === 5) break;
}
console.log(calls.join(","));
