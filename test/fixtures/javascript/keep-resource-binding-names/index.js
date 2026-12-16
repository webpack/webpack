Function.prototype[Symbol.dispose] = function () {};
{
	using fn = function () {};
	console.log(fn.name);
}
