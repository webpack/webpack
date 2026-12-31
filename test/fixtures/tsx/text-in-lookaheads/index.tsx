const grouped = (<p>it's (grouped</p>);
const colon = a ? (<b>)</b>) : <c>it's :</c>;
const arrow = a ? (b): c => <d>it's</d> : e;
const defaults = (a = <b>)it's</b>): c => a;
const nested = (a, b = [<c d=")">{(e)}</c>], { f = <g>'</g> }): void => {};
const tags = (a = <b.c<d> e={")"} {...f} g=<h>)</h>>{/* it's */}<i />"</b.c>): j => a;
const asynchronous = async (a = <>(</>): Promise<b> => a;
function declared(a = <b>)</b>): c { return <d />; }
class A { b = <c>it's;</c>; d(e = <f>)</f>): g { return <h />; } }
const plain = (a = b < c, d = (<T,>(e: T) => e)): f => a;
