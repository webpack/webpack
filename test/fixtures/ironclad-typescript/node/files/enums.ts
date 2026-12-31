export enum Level {
	Low = 1,
	High
}
export namespace Shapes {
	export interface Size {
		width: number;
		height: number;
	}
	export const area = ({ width, height }: Size): number => width * height;
}
