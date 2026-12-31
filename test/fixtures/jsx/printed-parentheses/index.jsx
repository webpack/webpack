f((<a />)(b), new (<a />)(), (<a />)`x`, (<a />).b, (<a />)?.b, (<></>).c);
class Component extends (<a />) {
	field = <a />;
}
const compared = [
	(<a />) < b,
	a < (<b />),
	a < <></>,
	a + (<a />) < b,
	a + !(<a />) < b,
	typeof (<a />) < b,
	((<a />) + b) < c,
	-a.b(<a />) < c
];
const operated = [(<a />) <= b, (<a />) << b, (<a />) > b, a ** <b />, a && <b />, (<a />) || b];
const awaited = async () => { (await (<a />)) < b; };
const patterns = [a < /b/, a < /b/.c, a << /b/, a <= /b/];
