import "./lib";
import "./extend";
import * as ns from "./barrel";
import * as ownNs from "./own-barrel";

export const hasAdded = "added" in ns;
export const hasMissing = "missing" in ns;
export const ownHasAdded = "added" in ownNs;
export const ownHasMissing = "missing" in ownNs;
