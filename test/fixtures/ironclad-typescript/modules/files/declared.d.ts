import type { i32 } from "../../../../../tooling/ironclad/ironclad";
export interface Told {
	a: i32;
	b?: string;
}
declare function none(): void;
export declare const value: i32;
export type Many = Told[];
