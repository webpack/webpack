const base = "https://const.example.com/";

__webpack_public_path__ = base;

export const load = () => import("./constbind-lazy");
