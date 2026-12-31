const arrows = a ? (b) => <c>:</c> : (d) => <e />;
const grouped = a ? (<b>)</b>) : (<c>(</c>);
const nested = <a>{b ? (c) => <d /> : <e f={g ? (h) : i} />}</a>;
