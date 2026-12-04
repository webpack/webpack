function path(dir, type, minified) {
	var result = dir + "/";
	if (!minified) result += "min";
	result += "." + (type || "css");
	return result;
}
console.log(path("a", "js", false), path("b", "", true));
