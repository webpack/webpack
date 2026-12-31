type Params = Record<string, string | string[]>;

const isText = (value: unknown) => typeof value === "string";

/** Route parameters come from the browser: anything but text never reaches the component. */
export const checkParams = (params: unknown): Params => {
	const isValid =
		typeof params === "object" &&
		params !== null &&
		!Array.isArray(params) &&
		Object.values(params).every((value) =>
			Array.isArray(value) ? value.every(isText) : isText(value)
		);
	if (!isValid) throw new Error("Route parameters have to be strings or lists of strings");
	return params as Params;
};
