const names = [<await.a />, <yield.a />, <let.a />, <package.a />];
async function outer() {
	function inner() {
		return <await.a />;
	}
}
function* generate() {
	return () => <yield.a />;
}
