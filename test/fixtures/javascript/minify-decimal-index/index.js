function read() {
	arguments[4294967295] = "large";
	arguments["01"] = "leading zero";
	console.log(arguments[4294967295], arguments["4294967295"], arguments["01"]);
}
read();
