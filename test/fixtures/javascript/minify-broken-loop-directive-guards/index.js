for ("other"; "use strict";) break;
try {
	leaked = 1;
	console.log("ok");
} catch (error) {
	console.log(error.name);
}
