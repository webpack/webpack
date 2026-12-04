import { writeFileSync as write } from "fs";
function doNothing(object) {}
const { writeFileSync = write } = {};
doNothing({ writeFileSync });
{
	const { writeFileSync = write } = {};
	doNothing({ writeFileSync });
}
export { writeFileSync };
