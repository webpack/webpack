const tags = [<a />, <a-b />, <A />, <_a />, <$a />, <éa />];
const members = [<a.b />, <A.b.c />, <this.a.b />, <A.b-c />];
const self = () => <this />;
const nested = <A b={<c />} d=<e /> f={() => <g>{h ? <i /> : null}</g>} />;
const read = [(<a />).b, (<a />).b(c), (<a />)(b), (<a />)`b`, (<a />)?.b(c)];
const operands = [new (<A />)(), !(<a />), 1 / <a />, a < <b />, (<a />) || b];
