const base = "https://" + `joined.${"example"}.com/`;

__webpack_public_path__ = base;

export const load = () => import("./constjoined-lazy");
