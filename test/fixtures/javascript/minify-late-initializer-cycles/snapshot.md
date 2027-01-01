## tokenizes: tokens

```
comment[0,53|2,53|0,2]// function[54,62] name[63,66] ([66,67] )[67,68] {[69,70] var[72,75] name[76,77] =[78,79] name[80,81] ==/!=/===/!==[82,85] name[86,87] ;[87,88] return[90,96] name[97,98] ;[98,99] }[100,101] name[102,109] .[109,110] name[110,113] ([113,114] name[114,117] ([117,118] )[118,119] )[119,120] ;[120,121] comment[122,188|124,188|122,124]// function[189,197] name[198,204] ([204,205] )[205,206] {[207,208] var[210,213] name[214,215] =[216,217] name[218,219] ==/!=/===/!==[220,223] name[224,225] ;[225,226] var[228,231] name[232,233] =[234,235] name[236,237] ==/!=/===/!==[238,241] name[242,243] ;[243,244] return[246,252] [[253,254] name[254,255] ,[255,256] name[257,258] ][258,259] ;[259,260] }[261,262] name[263,270] .[270,271] name[271,274] ([274,275] name[275,281] ([281,282] )[282,283] .[283,284] name[284,288] ([288,289] )[289,290] )[290,291] ;[291,292] function[293,301] name[302,306] ([306,307] )[307,308] {[309,310] var[312,315] name[316,317] =[318,319] name[320,321] ==/!=/===/!==[322,325] name[326,327] ;[327,328] var[330,333] name[334,335] =[336,337] name[338,339] ==/!=/===/!==[340,343] name[344,345] ;[345,346] var[348,351] name[352,353] =[354,355] name[356,357] ==/!=/===/!==[358,360] name[361,362] ;[362,363] return[365,371] [[372,373] name[373,374] ,[374,375] name[376,377] ,[377,378] name[379,380] ][380,381] ;[381,382] }[383,384] name[385,392] .[392,393] name[393,396] ([396,397] name[397,401] ([401,402] )[402,403] .[403,404] name[404,408] ([408,409] )[409,410] )[410,411] ;[411,412] comment[413,442|415,442|413,415]// function[443,451] name[452,457] ([457,458] )[458,459] {[460,461] var[463,466] name[467,468] =[469,470] num[471,472] ;[472,473] var[475,478] name[479,480] =[481,482] name[483,484] ==/!=/===/!==[485,488] name[489,490] ;[490,491] return[493,499] name[500,501] ==/!=/===/!==[502,505] name[506,507] ;[507,508] }[509,510] name[511,518] .[518,519] name[519,522] ([522,523] name[523,528] ([528,529] )[529,530] )[530,531] ;[531,532] end=533
```

## parses: tree

```
Program[0,533] sourceType="module"
  body[0]: FunctionDeclaration[54,101]
    id: Identifier[63,66] name="own"
    body: BlockStatement[69,101]
      body[0]: VariableDeclaration[72,88] kind="var"
        declarations: VariableDeclarator[76,87]
          id: Identifier[76,77] name="x"
          init: BinaryExpression[80,87] operator="==="
            left: Identifier[80,81] name="x"
            right: Identifier[86,87] name="x"
      body[1]: ReturnStatement[90,99]
        argument: Identifier[97,98] name="x"
  body[1]: ExpressionStatement[102,121]
    expression: CallExpression[102,120]
      callee: MemberExpression[102,113]
        object: Identifier[102,109] name="console"
        property: Identifier[110,113] name="log"
      arguments: CallExpression[114,119]
        callee: Identifier[114,117] name="own"
  body[2]: FunctionDeclaration[189,262]
    id: Identifier[198,204] name="mutual"
    body: BlockStatement[207,262]
      body[0]: VariableDeclaration[210,226] kind="var"
        declarations: VariableDeclarator[214,225]
          id: Identifier[214,215] name="a"
          init: BinaryExpression[218,225] operator="==="
            left: Identifier[218,219] name="b"
            right: Identifier[224,225] name="b"
      body[1]: VariableDeclaration[228,244] kind="var"
        declarations: VariableDeclarator[232,243]
          id: Identifier[232,233] name="b"
          init: BinaryExpression[236,243] operator="!=="
            left: Identifier[236,237] name="a"
            right: Identifier[242,243] name="a"
      body[2]: ReturnStatement[246,260]
        argument: ArrayExpression[253,259]
          elements[0]: Identifier[254,255] name="a"
          elements[1]: Identifier[257,258] name="b"
  body[3]: ExpressionStatement[263,292]
    expression: CallExpression[263,291]
      callee: MemberExpression[263,274]
        object: Identifier[263,270] name="console"
        property: Identifier[271,274] name="log"
      arguments: CallExpression[275,290]
        callee: MemberExpression[275,288]
          object: CallExpression[275,283]
            callee: Identifier[275,281] name="mutual"
          property: Identifier[284,288] name="join"
  body[4]: FunctionDeclaration[293,384]
    id: Identifier[302,306] name="ring"
    body: BlockStatement[309,384]
      body[0]: VariableDeclaration[312,328] kind="var"
        declarations: VariableDeclarator[316,327]
          id: Identifier[316,317] name="c"
          init: BinaryExpression[320,327] operator="!=="
            left: Identifier[320,321] name="e"
            right: Identifier[326,327] name="e"
      body[1]: VariableDeclaration[330,346] kind="var"
        declarations: VariableDeclarator[334,345]
          id: Identifier[334,335] name="d"
          init: BinaryExpression[338,345] operator="==="
            left: Identifier[338,339] name="c"
            right: Identifier[344,345] name="c"
      body[2]: VariableDeclaration[348,363] kind="var"
        declarations: VariableDeclarator[352,362]
          id: Identifier[352,353] name="e"
          init: BinaryExpression[356,362] operator="!="
            left: Identifier[356,357] name="d"
            right: Identifier[361,362] name="d"
      body[3]: ReturnStatement[365,382]
        argument: ArrayExpression[372,381]
          elements[0]: Identifier[373,374] name="c"
          elements[1]: Identifier[376,377] name="d"
          elements[2]: Identifier[379,380] name="e"
  body[5]: ExpressionStatement[385,412]
    expression: CallExpression[385,411]
      callee: MemberExpression[385,396]
        object: Identifier[385,392] name="console"
        property: Identifier[393,396] name="log"
      arguments: CallExpression[397,410]
        callee: MemberExpression[397,408]
          object: CallExpression[397,403]
            callee: Identifier[397,401] name="ring"
          property: Identifier[404,408] name="join"
  body[6]: FunctionDeclaration[443,510]
    id: Identifier[452,457] name="chain"
    body: BlockStatement[460,510]
      body[0]: VariableDeclaration[463,473] kind="var"
        declarations: VariableDeclarator[467,472]
          id: Identifier[467,468] name="f"
          init: Literal[471,472] value=1 raw="1"
      body[1]: VariableDeclaration[475,491] kind="var"
        declarations: VariableDeclarator[479,490]
          id: Identifier[479,480] name="g"
          init: BinaryExpression[483,490] operator="==="
            left: Identifier[483,484] name="f"
            right: Identifier[489,490] name="f"
      body[2]: ReturnStatement[493,508]
        argument: BinaryExpression[500,507] operator="==="
          left: Identifier[500,501] name="g"
          right: Identifier[506,507] name="g"
  body[7]: ExpressionStatement[511,532]
    expression: CallExpression[511,531]
      callee: MemberExpression[511,522]
        object: Identifier[511,518] name="console"
        property: Identifier[519,522] name="log"
      arguments: CallExpression[523,530]
        callee: Identifier[523,528] name="chain"
```

## prints {"mode":"beautify"}: code

```
function own() {
  var x = x === x;
  return x;
}
console.log(own());
function mutual() {
  var a = b === b;
  var b = a !== a;
  return [a, b];
}
console.log(mutual().join());
function ring() {
  var c = e !== e;
  var d = c === c;
  var e = d != d;
  return [c, d, e];
}
console.log(ring().join());
function chain() {
  var f = 1;
  var g = f === f;
  return g === g;
}
console.log(chain());
```

## prints {"mode":"minify"}: code

```
function own(){var x=x===x;return x}console.log(own());function mutual(){var a=b===b;var b=a!==a;return[a,b]}console.log(mutual().join());function ring(){var c=e!==e;var d=c===c;var e=d!=d;return[c,d,e]}console.log(ring().join());function chain(){var f=1;var g=f===f;return g===g}console.log(chain());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function own(){var n=n==n;return n}function mutual(){var n=o==o,o=n!=n;return[n,o]}function ring(){var n=r!=r,o=n==n,r=o!=o;return[n,o,r]}function chain(){return!0}console.log(own()),console.log(mutual().join()),console.log(ring().join()),console.log(chain());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function own(){var x=x==x;return x}function mutual(){var a=b==b,b=a!=a;return[a,b]}function ring(){var c=e!=e,d=c==c,e=d!=d;return[c,d,e]}function chain(){return!0}console.log(own()),console.log(mutual().join()),console.log(ring().join()),console.log(chain());
```

## prints {"mode":"copy"}: code

```
// An initializer comparing its own name with itself.
function own() {
	var x = x === x;
	return x;
}
console.log(own());
// Initializers comparing each other's names, in two and in three.
function mutual() {
	var a = b === b;
	var b = a !== a;
	return [a, b];
}
console.log(mutual().join());
function ring() {
	var c = e !== e;
	var d = c === c;
	var e = d != d;
	return [c, d, e];
}
console.log(ring().join());
// One that ends still folds.
function chain() {
	var f = 1;
	var g = f === f;
	return g === g;
}
console.log(chain());

```
