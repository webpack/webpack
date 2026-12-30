globalThis.result = ((left, right) => {
	console.log(left + right);
})();
console.log(globalThis.result);
delete globalThis.result;
