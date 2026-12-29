import helper from "./helper";
import shared from "./shared";

import("./lazy").then(({ default: lazy }) => {
	console.log(`${helper}: ${shared} ${lazy} runs: ${global.sharedRuns}`);
});
