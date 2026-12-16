let c = 0;
const b = () => {
	c++;
	return 0;
};
export const r = [f((b() || true) ? 1 : 2), c];
