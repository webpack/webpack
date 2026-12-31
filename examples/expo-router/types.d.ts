declare module "*.css";

declare module "react-server-dom-webpack/client" {
	export function createFromReadableStream<T>(
		stream: ReadableStream,
		options?: { callServer?: (id: string, args: unknown[]) => Promise<unknown> }
	): Promise<T>;
}
