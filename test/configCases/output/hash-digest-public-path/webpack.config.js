"use strict";

module.exports = {
	optimization: { realContentHash: false },
	module: {
		rules: [
			{
				test: /\.txt$/,
				type: "asset/resource",
				generator: {
					filename: "[contenthash:hex:8][ext]",
					publicPath: "/cdn/[contenthash:base64:8]/"
				}
			}
		]
	}
};
