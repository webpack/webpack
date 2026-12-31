const body = a ? (b): c => <d>it's : ,</d> : e;
const alternate = a ? (b) : c => <d>, : )</d>;
const generic = a ? (b) => <T,>(c: T = <d>) :</d>) => <e>:</e> : f;
const typed = a ? <T,>(b = <c>) :</c>, { d = <e>{"}"}</e> }): f => b : <g />;
const nested = a ? (b = <c>)</c>): d => b ? <e>:</e> : <f>:</f> : g;
const compared = a ? (b): c => d < e : f;
