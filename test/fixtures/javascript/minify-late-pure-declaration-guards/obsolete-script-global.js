var external = 1;
external = 2;
console.log(
	"global",
	this.external,
	Object.prototype.hasOwnProperty.call(this, "external")
);
