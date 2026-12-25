const base = `https://converted.example.com/${/a/}/`;

__webpack_public_path__ = base;

export const load = () => import("./converted-lazy");
