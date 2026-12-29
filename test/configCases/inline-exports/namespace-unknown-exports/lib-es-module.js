// webpack can't tell which names this has
(function (factory) {
	factory(exports);
})((target) => {
	Object.defineProperty(target, "__esModule", { value: true });
	target.parse = () => "parsed";
});
