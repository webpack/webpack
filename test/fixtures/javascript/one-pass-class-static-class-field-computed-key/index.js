var count = 0;
(class {
	static [count++] = class {};
});
console.log(count);
