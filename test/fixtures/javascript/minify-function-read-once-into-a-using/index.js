export function run(consume) {
	const resource = () => 1;
	using held = resource;
	consume(resource);
}
