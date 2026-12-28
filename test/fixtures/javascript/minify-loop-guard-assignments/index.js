function makeRequests(urls, mix) {
	var requests = [], req, url;
	for (var i = 0; i < urls.length; i++) {
		url = urls[i];
		req = { attributes: {} };
		if (typeof url === "string") req.url = url;
		else if (url.url) {
			mix(req, url);
			url = url.url;
		} else continue;
		mix(req, url);
		requests.push(req);
	}
	return requests;
}
