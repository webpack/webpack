// the public path is read when the module runs, so the runtime must be bound by then
export const asset = `${__webpack_public_path__}asset.txt`;

export function base() {
	return __webpack_public_path__;
}

export const hash = () => typeof __webpack_hash__;
