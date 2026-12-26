export async function awaited() {
  let value;
  const empty = () => {};
  value = await load();
  await empty().then(() => consume(value));
}
export function named() {
  const empty = () => {};
  return empty().then(consume);
}
export function direct() { return (() => {})().value; }
export function asynchronous() { return (async () => {})().then(consume); }
export function argument() { return ((unused) => {})(effect()).then(consume); }
