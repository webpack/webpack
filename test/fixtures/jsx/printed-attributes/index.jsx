const quotes = <a b="'" c='"' d="&quot;&quot;'" e='&apos;"' f='"&#39;' g="it&apos;s" h="\\" />;
const names = <a b- c- {...d} e-={f} />;
const commas = <a b={(c, d)} {...(e, f)}>{(g, h)}</a>;
const long = <Component attribute="a value that is long" another={value} {...properties} last />;
const string = <a className="one attribute that is a string stays on the line of its tag, however long" />;
const closing = <Component attribute={value} another="a value that is long enough">text</Component>;
const values = <a b={first && second && third && fourth && fifth && sixth && seventh && eighth} c={a.b.c} d={x ? <b /> : null} />;
const calls = <a b={() => { call(); }} c={function () { call(); }} d={[1]} e={{ f }} g={await h} i={`j`} k={l?.()} m={n`o`} />;
