## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] ,[17,18] name[19,20] ,[20,21] name[22,23] ,[23,24] name[25,26] )[26,27] {[28,29] return[31,37] name[38,39] ?[40,41] ([42,43] name[43,44] |[45,46] +/-[47,48] name[48,49] )[49,50] ==/!=/===/!==[51,54] num[55,56] :[57,58] ([59,60] name[60,61] |[62,63] +/-[64,65] name[65,66] )[66,67] ==/!=/===/!==[68,71] num[72,73] ;[73,74] }[75,76] name[77,84] .[84,85] name[85,88] ([88,89] name[89,95] ([95,96] true[96,100] ,[100,101] num[102,103] ,[103,104] num[105,106] ,[106,107] num[108,109] )[109,110] ,[110,111] name[112,118] ([118,119] false[119,124] ,[124,125] num[126,127] ,[127,128] num[129,130] ,[130,131] num[132,133] )[133,134] )[134,135] ;[135,136] function[137,145] name[146,151] ([151,152] name[152,153] ,[153,154] name[155,156] ,[156,157] name[158,159] )[159,160] {[161,162] return[164,170] name[171,172] ?[173,174] ([175,176] name[176,177] |[178,179] name[180,181] )[181,182] ==/!=/===/!==[183,186] num[187,188] :[189,190] ([191,192] name[192,193] |[194,195] name[196,197] )[197,198] ==/!=/===/!==[199,202] num[203,204] ;[204,205] }[206,207] name[208,215] .[215,216] name[216,219] ([219,220] name[220,225] ([225,226] true[226,230] ,[230,231] num[232,234]=0n ,[234,235] num[236,238]=0n )[238,239] )[239,240] ;[240,241] name[242,249] .[249,250] name[250,253] ([253,254] name[254,259] ([259,260] false[260,265] ,[265,266] num[267,269]=1n ,[269,270] num[271,273]=0n )[273,274] )[274,275] ;[275,276] end=277
```

## parses: tree

```
Program[0,277] sourceType="module"
  body[0]: FunctionDeclaration[0,76]
    id: Identifier[9,15] name="choose"
    params[0]: Identifier[16,17] name="b"
    params[1]: Identifier[19,20] name="c"
    params[2]: Identifier[22,23] name="d"
    params[3]: Identifier[25,26] name="e"
    body: BlockStatement[28,76]
      body: ReturnStatement[31,74]
        argument: ConditionalExpression[38,73]
          test: Identifier[38,39] name="b"
          consequent: BinaryExpression[42,56] operator="!=="
            left: BinaryExpression[43,49] operator="|"
              left: Identifier[43,44] name="c"
              right: UnaryExpression[47,49] prefix operator="+"
                argument: Identifier[48,49] name="d"
            right: Literal[55,56] value=0 raw="0"
          alternate: BinaryExpression[59,73] operator="!=="
            left: BinaryExpression[60,66] operator="|"
              left: Identifier[60,61] name="d"
              right: UnaryExpression[64,66] prefix operator="+"
                argument: Identifier[65,66] name="e"
            right: Literal[72,73] value=0 raw="0"
  body[1]: ExpressionStatement[77,136]
    expression: CallExpression[77,135]
      callee: MemberExpression[77,88]
        object: Identifier[77,84] name="console"
        property: Identifier[85,88] name="log"
      arguments[0]: CallExpression[89,110]
        callee: Identifier[89,95] name="choose"
        arguments[0]: Literal[96,100] value=true raw="true"
        arguments[1]: Literal[102,103] value=1 raw="1"
        arguments[2]: Literal[105,106] value=0 raw="0"
        arguments[3]: Literal[108,109] value=0 raw="0"
      arguments[1]: CallExpression[112,134]
        callee: Identifier[112,118] name="choose"
        arguments[0]: Literal[119,124] value=false raw="false"
        arguments[1]: Literal[126,127] value=1 raw="1"
        arguments[2]: Literal[129,130] value=0 raw="0"
        arguments[3]: Literal[132,133] value=0 raw="0"
  body[2]: FunctionDeclaration[137,207]
    id: Identifier[146,151] name="other"
    params[0]: Identifier[152,153] name="b"
    params[1]: Identifier[155,156] name="c"
    params[2]: Identifier[158,159] name="d"
    body: BlockStatement[161,207]
      body: ReturnStatement[164,205]
        argument: ConditionalExpression[171,204]
          test: Identifier[171,172] name="b"
          consequent: BinaryExpression[175,188] operator="!=="
            left: BinaryExpression[176,181] operator="|"
              left: Identifier[176,177] name="c"
              right: Identifier[180,181] name="d"
            right: Literal[187,188] value=0 raw="0"
          alternate: BinaryExpression[191,204] operator="!=="
            left: BinaryExpression[192,197] operator="|"
              left: Identifier[192,193] name="d"
              right: Identifier[196,197] name="c"
            right: Literal[203,204] value=0 raw="0"
  body[3]: ExpressionStatement[208,241]
    expression: CallExpression[208,240]
      callee: MemberExpression[208,219]
        object: Identifier[208,215] name="console"
        property: Identifier[216,219] name="log"
      arguments: CallExpression[220,239]
        callee: Identifier[220,225] name="other"
        arguments[0]: Literal[226,230] value=true raw="true"
        arguments[1]: Literal[232,234] value=0n raw="0n"
        arguments[2]: Literal[236,238] value=0n raw="0n"
  body[4]: ExpressionStatement[242,276]
    expression: CallExpression[242,275]
      callee: MemberExpression[242,253]
        object: Identifier[242,249] name="console"
        property: Identifier[250,253] name="log"
      arguments: CallExpression[254,274]
        callee: Identifier[254,259] name="other"
        arguments[0]: Literal[260,265] value=false raw="false"
        arguments[1]: Literal[267,269] value=1n raw="1n"
        arguments[2]: Literal[271,273] value=0n raw="0n"
```

## prints {"mode":"beautify"}: code

```
function choose(b, c, d, e) {
  return b ? (c | +d) !== 0 : (d | +e) !== 0;
}
console.log(choose(true, 1, 0, 0), choose(false, 1, 0, 0));
function other(b, c, d) {
  return b ? (c | d) !== 0 : (d | c) !== 0;
}
console.log(other(true, 0n, 0n));
console.log(other(false, 1n, 0n));
```

## prints {"mode":"minify"}: code

```
function choose(b,c,d,e){return b?(c|+d)!==0:(d|+e)!==0}console.log(choose(true,1,0,0),choose(false,1,0,0));function other(b,c,d){return b?(c|d)!==0:(d|c)!==0}console.log(other(true,0n,0n));console.log(other(false,1n,0n));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function choose(b,c,d,e){return!!(b?c|+d:d|+e)}console.log(choose(!0,1,0,0),choose(!1,1,0,0));function other(b,c,d){return b?(c|d)!==0:(d|c)!==0}console.log(other(!0,0n,0n)),console.log(other(!1,1n,0n));
```

## prints {"mode":"copy"}: code

```
function choose(b, c, d, e) {
	return b ? (c | +d) !== 0 : (d | +e) !== 0;
}
console.log(choose(true, 1, 0, 0), choose(false, 1, 0, 0));
function other(b, c, d) {
	return b ? (c | d) !== 0 : (d | c) !== 0;
}
console.log(other(true, 0n, 0n));
console.log(other(false, 1n, 0n));

```
