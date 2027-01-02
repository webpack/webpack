## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] )[17,18] {[19,20] return[22,28] [[29,30] typeof[30,36] name[37,38] ,[38,39] typeof[40,46] name[47,48] ,[48,49] name[50,51] ][51,52] ;[52,53] for[55,58] ([59,60] var[60,63] name[64,65] in[66,68] name[69,70] )[70,71] {[72,73] var[76,79] name[80,81] ;[81,82] }[84,85] var[87,90] name[91,92] =[93,94] num[95,96] ;[96,97] }[98,99] function[100,108] name[109,114] ([114,115] name[115,116] )[116,117] {[118,119] return[121,127] [[128,129] typeof[129,135] name[136,137] ,[137,138] name[139,140] ][140,141] ;[141,142] var[144,147] name[148,149] =[150,151] num[152,153] ;[153,154] var[156,159] name[160,161] =[162,163] num[164,165] ;[165,166] }[167,168] function[169,177] name[178,185] ([185,186] name[186,187] )[187,188] {[189,190] return[192,198] name[199,200] ;[200,201] var[203,206] {[207,208] name[209,210] }[211,212] =[213,214] name[215,216] ;[216,217] }[218,219] name[220,227] .[227,228] name[228,231] ([231,232] name[232,238] ([238,239] num[239,240] )[240,241] ,[241,242] name[243,248] ([248,249] num[249,250] )[250,251] ,[251,252] name[253,260] ([260,261] num[261,262] )[262,263] )[263,264] ;[264,265] end=266
```

## parses: tree

```
Program[0,266] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,15] name="looped"
    params: Identifier[16,17] name="x"
    body: BlockStatement[19,99]
      body[0]: ReturnStatement[22,53]
        argument: ArrayExpression[29,52]
          elements[0]: UnaryExpression[30,38] prefix operator="typeof"
            argument: Identifier[37,38] name="d"
          elements[1]: UnaryExpression[40,48] prefix operator="typeof"
            argument: Identifier[47,48] name="e"
          elements[2]: Identifier[50,51] name="x"
      body[1]: ForInStatement[55,85]
        left: VariableDeclaration[60,65] kind="var"
          declarations: VariableDeclarator[64,65]
            id: Identifier[64,65] name="d"
        right: Identifier[69,70] name="x"
        body: BlockStatement[72,85]
          body: VariableDeclaration[76,82] kind="var"
            declarations: VariableDeclarator[80,81]
              id: Identifier[80,81] name="e"
      body[2]: VariableDeclaration[87,97] kind="var"
        declarations: VariableDeclarator[91,96]
          id: Identifier[91,92] name="d"
          init: Literal[95,96] value=2 raw="2"
  body[1]: FunctionDeclaration[100,168]
    id: Identifier[109,114] name="twice"
    params: Identifier[115,116] name="x"
    body: BlockStatement[118,168]
      body[0]: ReturnStatement[121,142]
        argument: ArrayExpression[128,141]
          elements[0]: UnaryExpression[129,137] prefix operator="typeof"
            argument: Identifier[136,137] name="d"
          elements[1]: Identifier[139,140] name="x"
      body[1]: VariableDeclaration[144,154] kind="var"
        declarations: VariableDeclarator[148,153]
          id: Identifier[148,149] name="d"
          init: Literal[152,153] value=1 raw="1"
      body[2]: VariableDeclaration[156,166] kind="var"
        declarations: VariableDeclarator[160,165]
          id: Identifier[160,161] name="d"
          init: Literal[164,165] value=2 raw="2"
  body[2]: FunctionDeclaration[169,219]
    id: Identifier[178,185] name="pattern"
    params: Identifier[186,187] name="x"
    body: BlockStatement[189,219]
      body[0]: ReturnStatement[192,201]
        argument: Identifier[199,200] name="x"
      body[1]: VariableDeclaration[203,217] kind="var"
        declarations: VariableDeclarator[207,216]
          id: ObjectPattern[207,212]
            properties: Property[209,210] shorthand kind="init"
              key: Identifier[209,210] name="a"
              value: Identifier[209,210] name="a"
          init: Identifier[215,216] name="x"
  body[3]: ExpressionStatement[220,265]
    expression: CallExpression[220,264]
      callee: MemberExpression[220,231]
        object: Identifier[220,227] name="console"
        property: Identifier[228,231] name="log"
      arguments[0]: CallExpression[232,241]
        callee: Identifier[232,238] name="looped"
        arguments: Literal[239,240] value=1 raw="1"
      arguments[1]: CallExpression[243,251]
        callee: Identifier[243,248] name="twice"
        arguments: Literal[249,250] value=2 raw="2"
      arguments[2]: CallExpression[253,263]
        callee: Identifier[253,260] name="pattern"
        arguments: Literal[261,262] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function looped(x) {
  return [typeof d, typeof e, x];
  for (var d in x) {
    var e;
  }
  var d = 2;
}
function twice(x) {
  return [typeof d, x];
  var d = 1;
  var d = 2;
}
function pattern(x) {
  return x;
  var { a } = x;
}
console.log(looped(1), twice(2), pattern(3));
```

## prints {"mode":"minify"}: code

```
function looped(x){return[typeof d,typeof e,x];for(var d in x){var e}var d=2}function twice(x){return[typeof d,x];var d=1;var d=2}function pattern(x){return x;var{a}=x}console.log(looped(1),twice(2),pattern(3));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function looped(x){return[typeof d,typeof e,x];var d,e}function twice(x){return["undefined",x]}function pattern(x){return x;var{a}=x}console.log(looped(1),twice(2),pattern(3));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function looped(e){return[typeof r,typeof t,e];var r,t}function twice(e){return["undefined",e]}function pattern(e){return e;var{a:r}=e}console.log(looped(1),twice(2),pattern(3));
```

## prints {"mode":"copy"}: code

```
function looped(x) {
	return [typeof d, typeof e, x];
	for (var d in x) {
		var e;
	}
	var d = 2;
}
function twice(x) {
	return [typeof d, x];
	var d = 1;
	var d = 2;
}
function pattern(x) {
	return x;
	var { a } = x;
}
console.log(looped(1), twice(2), pattern(3));

```
