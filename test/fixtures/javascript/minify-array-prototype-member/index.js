Array.prototype.slice = 1;
console.log([1, 2, 3].slice);
Object.defineProperty(Array.prototype, "map", {
	get: function () {
		return this;
	}
});
console.log([4, 5].map);
