export const calls = [];

// reassigned at runtime, before any other module resolves a path
__webpack_dynamic_public_path__ = (path) => {
	calls.push(path);
	return `dynamic/${path}`;
};
