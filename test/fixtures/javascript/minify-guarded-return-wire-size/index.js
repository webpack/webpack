var parseVersion = function (str) {
	var split = function (value) {
		return value.split(".").map(function (item) {
			return +item == item ? +item : item;
		});
	};
	var match = /^([^-+]+)?(?:-([^+]+))?(?:\+(.+))?$/.exec(str);
	var version = match[1] ? split(match[1]) : [];
	if (match[2]) {
		version.length++;
		version.push.apply(version, split(match[2]));
	}
	if (match[3]) {
		version.push([]);
		version.push.apply(version, split(match[3]));
	}
	return version;
};
console.log(JSON.stringify(parseVersion("1.2.3-alpha.1+build.2")));
