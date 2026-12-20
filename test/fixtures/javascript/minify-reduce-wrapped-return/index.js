(function () {
	function versionOf(source) {
		{
			return source.version;
		}
	}
	function countedVersion(source) {
		{
			{
				source.reads++;
				return source.version;
			}
		}
	}
	function read(source) {
		var version = versionOf(source);
		var counted = countedVersion(source);
		console.log(version, counted, source.reads);
	}
	read({ version: 2, reads: 0 });
})();
