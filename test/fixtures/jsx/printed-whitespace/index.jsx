const runs = <p>  two  spaces{a}   three   </p>;
const spaces = <p> {a} {b}{" "}{" "}{c} </p>;
const spelled = (
	<p>
		{" "}
		one{" "}
		<b>two</b>{" "}
		{' '}
		three
		{" "}
	</p>
);
const empty = [<p> </p>, <p>  </p>, <p>{" "}</p>, <p>
</p>];
const entities = (
	<p>
		&#32;spelled out&#x20;
		text
	</p>
);
const beside = <p>
	one &#32; two 
</p>;
const blankLines = (
	<ul>

		<li />


		<li />
		text


		text

	</ul>
);
const nested = <p><b>

	{" "}&#32;=</b>{" "}{a}</p>;
const punctuation = <p>
	<b>one</b>, <i>two</i>
	. <br />
	! <br />long <br /><i>three</i>(
	{a}
	)<br />long<br />!</p>;
const inside = <p>two  spaces inside a line</p>;
const after = <p>{a}  two spaces after</p>;
const parted = (
	<ul>
		<li />

		<li />


		{a}
	</ul>
);
const leading = <p>{" "}
	<b>one</b> text</p>;
const trailing = <p><b>one</b> text{" "}
</p>;
const oneSpace = <p> <b /> </p>;
