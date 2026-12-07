const asset = new URL(
	/* webpackPreload: true */ "./asset.txt",
	import.meta.url
);
console.log(asset.href);
