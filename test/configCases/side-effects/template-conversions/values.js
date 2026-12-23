export const calls = [];
export const stringifies = {
	toString() {
		calls.push("converted");
		return "";
	}
};
