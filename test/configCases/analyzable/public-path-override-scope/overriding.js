// Reassigns the public path once, unconditionally, so this entry's runtime bakes
// that value rather than the one it was configured with.
__webpack_public_path__ = "/from-runtime/";

export const load = () => import("./overriding-lazy");
