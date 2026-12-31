export interface Named {
	readonly name: string;
	age: number;
}
export type Reader = (at: number) => number;
export class Person implements Named {
	readonly name: string;
	age: number;
	constructor(name: string, age: number) {
		this.name = name;
		this.age = age;
	}
}
export let count = 0;
export const bump = (): void => {
	count++;
};
export function greet({ name, age }: Named): string {
	return `${name} is ${age}`;
}
export default "whole";
