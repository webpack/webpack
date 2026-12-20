import { createRequire } from "module";

const requireElsewhere = createRequire("/elsewhere/index.js");

export default requireElsewhere("!!changer!value");
