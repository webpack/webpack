var library = (function () {
	var library = { tags: { width: 256 } };
	(function () {
		var tags = library.tags;
		library.name = "tag" + tags.width;
		library.size = tags.width * 2;
	})();
	return library;
})();

module.exports = library;
