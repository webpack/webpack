import { createRequire } from "module";

const requireElsewhere = createRequire("/elsewhere/index.js");
const name = "marker";

export default requireElsewhere(`!!changer!./${name}`);
