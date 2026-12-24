// A runtime `__webpack_public_path__` assignment a branch may never reach can't be
// baked into a literal: which value a specifier is read against is not settled.
if (Math.random() < 0) {
	__webpack_public_path__ = "/dynamic/";
}

export const load = () => import("./async").then((m) => m.value);
