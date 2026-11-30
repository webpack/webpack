export let value = 0;

export const setOne = () => {
	value = 1;
};

export const setEnv = () => {
	value = process.env;
};
