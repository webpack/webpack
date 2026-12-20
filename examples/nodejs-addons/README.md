This example illustrates how to use [Node.js addons](https://nodejs.org/api/addons.html).

# example.js

```javascript
import { dlopen } from 'node:process';
import { fileURLToPath } from 'node:url';

const file = new URL("./file.node", import.meta.url);
const myModule = { exports: {} };

try {
	dlopen(myModule, fileURLToPath(file));
} catch (err) {
	console.log(err)
	// Handling errors
}

console.log(myModule.exports.hello());
// Outputs: world
```

# webpack.config.js

```javascript
"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
const config = {
	// mode: "development" || "production",
	target: "node",
	output: {
		// We strong recommend use `publicPath: 'auto'` or do not set `publicPath` at all to generate relative URLs
		// publicPath: 'auto'
	},
	module: {
		rules: [
			{
				test: /\.node$/,
				type: "asset/resource"
			}
		]
	}
};

module.exports = config;
```

# Info

## Unoptimized

```
asset 2bb0e77b6cb516f91391.node 16.5 KiB [emitted] [immutable] [from: file.node] (auxiliary name: main)
asset output.js 4.35 KiB [emitted] (name: main)
chunk (runtime: main) output.js (main) 457 bytes (javascript) 16.5 KiB (asset) 444 bytes (runtime) [entry] [rendered]
  > ./example.js main
  dependent modules 16.5 KiB (asset) 126 bytes (javascript) [dependent] 3 modules
  runtime modules 444 bytes 3 modules
  ./example.js 331 bytes [built] [code generated]
    [no exports]
    [used exports unknown]
    entry ./example.js main
webpack X.X.X compiled successfully
```

## Production mode

```
asset 2bb0e77b6cb516f91391.node 16.5 KiB [emitted] [immutable] [from: file.node] (auxiliary name: main)
asset output.js 451 bytes [emitted] [minimized] (name: main)
chunk (runtime: main) output.js (main) 457 bytes (javascript) 16.5 KiB (asset) 264 bytes (runtime) [entry] [rendered]
  > ./example.js main
  runtime modules 264 bytes 2 modules
  dependent modules 16.5 KiB (asset) 42 bytes (javascript) [dependent] 1 module
  ./example.js + 2 modules 415 bytes [not cacheable] [built] [code generated]
    [no exports]
    [no exports used]
    entry ./example.js main
webpack X.X.X compiled successfully
```
