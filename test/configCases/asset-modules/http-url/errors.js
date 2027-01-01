"use strict";

module.exports = [
	[
		/http:\/\/localhost:9990\/index\.css\?cache used to have no-cache lockfile entry and has content now, but lockfile is frozen/
	],
	[
		/http:\/\/localhost:9990\/index\.css\?no-cache has a lockfile entry and is no-cache now, but lockfile is frozen/
	],
	[
		/http:\/\/localhost:9990\/index\.css has an outdated lockfile entry, but lockfile is frozen/
	],
	[/http:\/\/localhost:9990\/resolve\.js integrity mismatch/],
	[
		/http:\/\/localhost:9990\/fallback\.js has no lockfile entry and lockfile is frozen/
	],
	[
		/http:\/\/localhost:9990\/redirect has an outdated lockfile entry, but lockfile is frozen/
	],
	[/while fetching http:\/\/localhost:9990\/resolve\.js\?error/],
	[
		/Module not found: Error: http:\/\/localhost:9990@127\.0\.0\.1:9100\/secret\.js doesn't match the allowedUris policy/
	],
	[/while decompressing http:\/\/localhost:9990\/resolve\.js\?invalid-gzip/],
	[/while decompressing http:\/\/localhost:9990\/resolve\.js\?invalid-br/],
	[/while decompressing http:\/\/localhost:9990\/resolve\.js\?invalid-deflate/],
	[
		/http:\/\/localhost:9990\/resolve\.js doesn't match the allowedUris policy after redirect/
	],
	[
		/Failed to connect to proxy server "http:\/\/localhost:9990": 407 Proxy Authentication Required/
	],
	[
		/Failed to connect to proxy server "http:\/\/localhost:9990": 502 No TLS for default-port\.test:443/
	],
	[/Failed to connect to proxy server "http:\/\/localhost:9994": /],
	[
		/Failed to connect to proxy server "https:\/\/localhost:9990": TLS to the proxy is not supported, so the login was not sent/
	],
	[
		/http:\/\/localhost:9990\/resolve\.js\?not-modified request status code = 304/
	],
	[
		/http:\/\/localhost:9990\/resolve\.js\?not-modified-location request status code = 304/
	],
	[
		/http:\/\/localhost:9990\/resolve\.js\?changed has changed compared to its lockfile entry/
	],
	[
		/http:\/\/localhost:9990\/repeat\.js\?max-size is larger than the maximum size of 1000 bytes/
	],
	[
		/http:\/\/localhost:9990\/repeat\.js\?gzip is larger than the maximum size of 1000 bytes/
	]
];
