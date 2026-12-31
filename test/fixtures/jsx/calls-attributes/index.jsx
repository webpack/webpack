const names = <a b c-d class="e" e:f="g" />;
const strings = <a b="it's" c='"' d="&quot;&amp;" e="\n" f="" />;
const lines = (
	<a
		b="first
			second &amp; third"
	/>
);
const values = <a b={"c"} d={{ e: 1 }} f={(g, h)} i={/* one */ j} />;
