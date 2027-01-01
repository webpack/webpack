const none = <a></a>;
const blank = <a>
</a>;
const empty = <a>{}{/* nothing */}</a>;
const one = <a>{b}</a>;
const text = <a>b</a>;
const several = <a>b{c}<d />{(e, f)}</a>;
const lines = (
	<a>
		first line
		second	line

		<b /> after {" "}
		{c} last
	</a>
);
const spaces = <a> b </a>;
const entities = <a>&lt;b&gt; &amp;c; &nbsp;d&unknown;</a>;
const spelledOut = (
	<a>
		b&#32;
		&#10;c
	</a>
);
const given = <a children="b">c</a>;
const fragments = <><a /><><b />c</></>;
