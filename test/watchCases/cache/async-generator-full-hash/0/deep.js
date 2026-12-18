// Its url bakes the compilation hash, which changes with the entry.
export const url = new URL("./asset.txt", import.meta.url);
