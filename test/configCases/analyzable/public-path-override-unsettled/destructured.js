const base = "https://destructured.example.com/";

[__webpack_public_path__] = base;

export const load = () => import("./destructured-lazy");
