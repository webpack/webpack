import { double } from "./helper";

// Reassigns the public path once, unconditionally, so this entry's runtime bakes that
// value — read off the `ConcatenatedModule` that absorbed the module reassigning it.
__webpack_public_path__ = "/from-runtime/";

export const load = () => import("./overriding-lazy");
export const n = double(21);
