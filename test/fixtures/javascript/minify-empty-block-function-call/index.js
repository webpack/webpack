function run() {
	if (typeof local === "function") console.log("early");
	{
		function local() {}
		local();
	}
	console.log(typeof local);
	{
		function effect() { console.log("effect"); }
		effect();
	}
	{
		function argument() {}
		argument(console.log("argument"));
	}
	{
		function defaults(value = console.log("default")) {}
		defaults();
	}
	{
		function other() {}
		effect();
	}
}
run();
