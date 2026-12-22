function collect(
	a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z,
	A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z,
	first, second, last
) {
	return [a, eval("last")].map(value => value + 1).join();
}
console.log(collect(...Array(55).fill(2)));
