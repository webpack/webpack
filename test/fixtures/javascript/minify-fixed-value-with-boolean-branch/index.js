function PlaylistLoader(src, vhs, options) {
	var _options = options,
		withCredentialsOption = _options.withCredentials,
		withCredentials =
			withCredentialsOption === void 0 ? false : withCredentialsOption,
		redirectsOption = _options.handleManifestRedirects,
		handleManifestRedirects =
			redirectsOption === void 0 ? false : redirectsOption;
	this.src = src;
	this.vhs_ = vhs;
	this.withCredentials = withCredentials;
	this.handleManifestRedirects = handleManifestRedirects;
}
var loader = new PlaylistLoader("a", 1, { withCredentials: true });
console.log(loader.withCredentials, loader.handleManifestRedirects);
