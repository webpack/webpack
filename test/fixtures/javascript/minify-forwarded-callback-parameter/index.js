function render(input, options) {
	return [console.log].forEach(callback => callback(input, options));
}
export async function prerender(input) {
	return await render(input);
}
prerender(42);
