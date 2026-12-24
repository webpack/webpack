if (Math.random() >= 0) return;

__webpack_public_path__ = "/after-return/";

module.exports = () => import("./returning-lazy");
