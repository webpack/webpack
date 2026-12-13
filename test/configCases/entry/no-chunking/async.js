// This is the async chunk
export default 42;
export const nested = () => import("./nested");
// a string a minimizer keeps, unlike the comment above
export const marker = "ASYNC_CHUNK_MARKER";
