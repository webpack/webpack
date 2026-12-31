/** A size with its name. */
export interface Size {
	name: string;
	length: number;
}

/** What gives a size its text. */
export type Unit = "px" | "em";
