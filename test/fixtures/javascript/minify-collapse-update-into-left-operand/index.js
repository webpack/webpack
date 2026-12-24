function half(count, scale) {
	if (scale) {
		count++;
		return count / scale;
	}
}
function pick(count, any) {
	if (any) {
		count++;
		return count ? "some" : "none";
	}
}
function either(count, fallback) {
	if (fallback) {
		count--;
		return count || fallback;
	}
}
function text(count, any) {
	if (any) {
		count++;
		return count.toString();
	}
}
function negate(count, any) {
	if (any) {
		count--;
		return -count;
	}
}
function square(count, any) {
	if (any) {
		count++;
		return count ** 2;
	}
}
function plus(count, any) {
	if (any) {
		count++;
		return 1 + count;
	}
}
console.log(half(1, 2), pick(-1, 1), either(1, "fallback"), text(1, 1));
console.log(negate(1, 1), square(1, 1), plus(1, 1));
