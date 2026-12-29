import shared from "./shared";

import("./lazy").then(({ default: lazy }) => {
	console.log(`${shared} ${lazy}`);
});
