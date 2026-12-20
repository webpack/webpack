import webpack from "webpack";
import type { Compiler } from "webpack";

const methods = {
	sync: (value: Uint8Array<ArrayBuffer>) => webpack.worker.transfer(value, [value.buffer]),
	async: async (value: ArrayBuffer) => webpack.worker.transfer({ value }, [value]),
	union: (flag: boolean) => flag ? webpack.worker.transfer(42, []) : "plain",
	nested: () => ({ nested: webpack.worker.transfer(42, []) }),
	plain: () => ({ value: 42 })
};

export const checkTransfer = async (compiler: Compiler) => {
	const worker = compiler.worker<typeof methods>("/absolute/worker.js");
	const input = new Uint8Array(4);
	const list: readonly ArrayBuffer[] = [input.buffer];
	const output: Uint8Array = await worker.run({ method: "sync", args: [input] }, { transferList: list });
	const asynchronous: { value: ArrayBuffer } = await worker.run("async", new ArrayBuffer(4));
	const union: number | string = await worker.run("union", true);
	const nested: ReturnType<typeof methods.nested> = await worker.run("nested");
	const plain: { value: number } = await worker.run("plain");
	// @ts-expect-error a value field alone does not carry the transfer brand
	const forged: ReturnType<typeof methods.sync> = { value: input };
	// @ts-expect-error only the returned value reaches the caller
	const envelope: ReturnType<typeof methods.sync> = await worker.run("sync", input);
	// @ts-expect-error views must name their backing ArrayBuffer explicitly
	await worker.run({ method: "sync", args: [input] }, { transferList: [input] });
	return { output, asynchronous, union, nested, plain, envelope, forged };
};

// A compatible package version has an independent declaration with the same protocol.
declare class ForeignTransferResult<T> {
	readonly value: T;
	readonly transferList: readonly ArrayBuffer[];
	readonly "webpack.worker.transfer": 1;
}
declare const foreignMethods: {
	output: () => ForeignTransferResult<number>;
};
export const checkForeignTransfer = (compiler: Compiler): Promise<number> =>
	compiler.worker<typeof foreignMethods>("/absolute/foreign-worker.js").run("output");
