// webpack can't tell which names this has
(function (factory) {
	factory(exports);
})((target) => {
	target.parse = () => "parsed";
});
