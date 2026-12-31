const plain = <a b c-d e:f />;
const strings = <a b="c" d='e' f="'" g='"' h=""i='' />;
const values = <a b={c} d={{ e: 1 }} f={() => { return <g /> }} />;
const elements = <a b=<c /> d=<></> e=<f>g</f> />;
const spread = <a {...b} c {...{ d, ...e }} { ... f } />;
const assigned = <a b = "c" d
	= {e} />;
const escapes = <a b="\n" c='\' d="line
break" />;
