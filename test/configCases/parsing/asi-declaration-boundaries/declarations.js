function declared() {
	return 1;
}
export { declared };

class Declared {}
export { Declared };

{}
export {};

if (global.flag) {}
export {};

if (global.flag) {} else {}
export {};

for (let index = 0; index < 0; index++) {}
export {};

for (const key in {}) {}
export {};

for (const value of []) {}
export {};

while (global.flag) {}
export {};

label: {}
export {};

switch (global.flag) {
	default:
		break;
}
export {};

try {} catch (error) {}
export {};

export function exported() {
	return 2;
}
export {};

export default class Default {}
export {};

if (global.flag) while (global.flag) {}
export {};
