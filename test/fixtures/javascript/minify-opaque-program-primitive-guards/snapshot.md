## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] return[17,23] name[24,25] ([25,26] num[26,27] )[27,28] ;[28,29] }[30,31] function[32,40] name[41,42] ([42,43] name[43,44] )[44,45] {[46,47] return[49,55] name[56,57] ([57,58] string[58,61|59,60]="p" )[61,62] ;[62,63] }[64,65] function[66,74] name[75,76] ([76,77] name[77,78] )[78,79] {[80,81] return[83,89] name[90,91] ([91,92] num[92,93] )[93,94] ;[94,95] }[96,97] function[98,106] name[107,108] ([108,109] name[109,110] )[110,111] {[112,113] return[115,121] name[122,123] ([123,124] false[124,129] )[129,130] ;[130,131] }[132,133] function[134,142] name[143,146] ([146,147] name[147,148] )[148,149] {[150,151] return[153,159] name[160,161] ([161,162] num[162,163] )[163,164] ;[164,165] }[166,167] function[168,176] name[177,179] ([179,180] name[180,181] )[181,182] {[183,184] return[186,192] name[193,194] ([194,195] +/-[195,196] num[196,197] )[197,198] ;[198,199] }[200,201] name[202,209] .[209,210] name[210,213] ([213,214] name[216,217] ([217,218] ([218,219] name[219,220] )[220,221] =>[222,224] name[225,226] +/-[227,228] num[229,230] )[230,231] ,[231,232] name[234,235] ([235,236] ([236,237] name[237,238] )[238,239] =>[240,242] name[243,244] +/-[245,246] string[247,250|248,249]="q" )[250,251] ,[251,252] name[254,255] ([255,256] ([256,257] name[257,258] )[258,259] =>[260,262] name[263,264] ==/!=/===/!==[265,268] num[269,270] )[270,271] ,[271,272] name[274,275] ([275,276] ([276,277] name[277,278] )[278,279] =>[280,282] name[283,284] ||[285,287] null[288,292] )[292,293] ,[293,294] name[296,299] ([299,300] ([300,301] name[301,302] )[302,303] =>[304,306] name[307,308] /[309,310] num[311,312] )[312,313] ,[313,314] name[316,318] ([318,319] ([319,320] name[320,321] )[321,322] =>[323,325] num[326,327] /[328,329] name[330,331] )[331,332] )[333,334] ;[334,335] name[336,343] .[343,344] name[344,347] ([347,348] string[348,355|349,354]="after" )[355,356] ;[356,357] end=358
```

## parses: tree

```
Program[0,358] sourceType="module"
  body[0]: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="n"
    params: Identifier[11,12] name="f"
    body: BlockStatement[14,31]
      body: ReturnStatement[17,29]
        argument: CallExpression[24,28]
          callee: Identifier[24,25] name="f"
          arguments: Literal[26,27] value=1 raw="1"
  body[1]: FunctionDeclaration[32,65]
    id: Identifier[41,42] name="s"
    params: Identifier[43,44] name="f"
    body: BlockStatement[46,65]
      body: ReturnStatement[49,63]
        argument: CallExpression[56,62]
          callee: Identifier[56,57] name="f"
          arguments: Literal[58,61] value="p" raw="\"p\""
  body[2]: FunctionDeclaration[66,97]
    id: Identifier[75,76] name="b"
    params: Identifier[77,78] name="f"
    body: BlockStatement[80,97]
      body: ReturnStatement[83,95]
        argument: CallExpression[90,94]
          callee: Identifier[90,91] name="f"
          arguments: Literal[92,93] value=0 raw="0"
  body[3]: FunctionDeclaration[98,133]
    id: Identifier[107,108] name="z"
    params: Identifier[109,110] name="f"
    body: BlockStatement[112,133]
      body: ReturnStatement[115,131]
        argument: CallExpression[122,130]
          callee: Identifier[122,123] name="f"
          arguments: Literal[124,129] value=false raw="false"
  body[4]: FunctionDeclaration[134,167]
    id: Identifier[143,146] name="inf"
    params: Identifier[147,148] name="f"
    body: BlockStatement[150,167]
      body: ReturnStatement[153,165]
        argument: CallExpression[160,164]
          callee: Identifier[160,161] name="f"
          arguments: Literal[162,163] value=1 raw="1"
  body[5]: FunctionDeclaration[168,201]
    id: Identifier[177,179] name="nz"
    params: Identifier[180,181] name="f"
    body: BlockStatement[183,201]
      body: ReturnStatement[186,199]
        argument: CallExpression[193,198]
          callee: Identifier[193,194] name="f"
          arguments: UnaryExpression[195,197] prefix operator="-"
            argument: Literal[196,197] value=1 raw="1"
  body[6]: ExpressionStatement[202,335]
    expression: CallExpression[202,334]
      callee: MemberExpression[202,213]
        object: Identifier[202,209] name="console"
        property: Identifier[210,213] name="log"
      arguments[0]: CallExpression[216,231]
        callee: Identifier[216,217] name="n"
        arguments: ArrowFunctionExpression[218,230] expression
          params: Identifier[219,220] name="x"
          body: BinaryExpression[225,230] operator="+"
            left: Identifier[225,226] name="x"
            right: Literal[229,230] value=1 raw="1"
      arguments[1]: CallExpression[234,251]
        callee: Identifier[234,235] name="s"
        arguments: ArrowFunctionExpression[236,250] expression
          params: Identifier[237,238] name="x"
          body: BinaryExpression[243,250] operator="+"
            left: Identifier[243,244] name="x"
            right: Literal[247,250] value="q" raw="\"q\""
      arguments[2]: CallExpression[254,271]
        callee: Identifier[254,255] name="b"
        arguments: ArrowFunctionExpression[256,270] expression
          params: Identifier[257,258] name="x"
          body: BinaryExpression[263,270] operator="==="
            left: Identifier[263,264] name="x"
            right: Literal[269,270] value=0 raw="0"
      arguments[3]: CallExpression[274,293]
        callee: Identifier[274,275] name="z"
        arguments: ArrowFunctionExpression[276,292] expression
          params: Identifier[277,278] name="x"
          body: LogicalExpression[283,292] operator="||"
            left: Identifier[283,284] name="x"
            right: Literal[288,292] raw="null"
      arguments[4]: CallExpression[296,313]
        callee: Identifier[296,299] name="inf"
        arguments: ArrowFunctionExpression[300,312] expression
          params: Identifier[301,302] name="x"
          body: BinaryExpression[307,312] operator="/"
            left: Identifier[307,308] name="x"
            right: Literal[311,312] value=0 raw="0"
      arguments[5]: CallExpression[316,332]
        callee: Identifier[316,318] name="nz"
        arguments: ArrowFunctionExpression[319,331] expression
          params: Identifier[320,321] name="x"
          body: BinaryExpression[326,331] operator="/"
            left: Literal[326,327] value=0 raw="0"
            right: Identifier[330,331] name="x"
  body[7]: ExpressionStatement[336,357]
    expression: CallExpression[336,356]
      callee: MemberExpression[336,347]
        object: Identifier[336,343] name="console"
        property: Identifier[344,347] name="log"
      arguments: Literal[348,355] value="after" raw="\"after\""
```

## prints {"mode":"beautify"}: code

```
function n(f) {
  return f(1);
}
function s(f) {
  return f("p");
}
function b(f) {
  return f(0);
}
function z(f) {
  return f(false);
}
function inf(f) {
  return f(1);
}
function nz(f) {
  return f(-1);
}
console.log(
  n((x) => x + 1),
  s((x) => x + "q"),
  b((x) => x === 0),
  z((x) => x || null),
  inf((x) => x / 0),
  nz((x) => 0 / x)
);
console.log("after");
```

## prints {"mode":"minify"}: code

```
function n(f){return f(1)}function s(f){return f("p")}function b(f){return f(0)}function z(f){return f(false)}function inf(f){return f(1)}function nz(f){return f(-1)}console.log(n(x=>x+1),s(x=>x+"q"),b(x=>x===0),z(x=>x||null),inf(x=>x/0),nz(x=>0/x));console.log("after");
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
console.log(2,"pq",!0,null,1/0,-0),console.log("after");
```

## prints {"mode":"copy"}: code

```
function n(f) {
	return f(1);
}
function s(f) {
	return f("p");
}
function b(f) {
	return f(0);
}
function z(f) {
	return f(false);
}
function inf(f) {
	return f(1);
}
function nz(f) {
	return f(-1);
}
console.log(
	n((x) => x + 1),
	s((x) => x + "q"),
	b((x) => x === 0),
	z((x) => x || null),
	inf((x) => x / 0),
	nz((x) => 0 / x)
);
console.log("after");

```
