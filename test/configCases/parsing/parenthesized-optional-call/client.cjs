exports.baseUrl = "https://api.example.com";
exports.getUrl = function (suffix) {
	return this.baseUrl + (suffix || "");
};
