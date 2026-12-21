## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,13] ,[13,14] name[15,16] )[16,17] {[18,19] return[21,27] [[28,29] name[29,30] +/-[31,32] name[33,34] ][34,35] ;[35,36] }[37,38] function[39,47] name[48,50] ([50,51] name[51,52] ,[52,53] name[54,55] )[55,56] {[57,58] var[60,63] name[64,65] =[66,67] name[68,69] +/-[70,71] name[72,73] ;[73,74] return[76,82] [[83,84] name[84,85] ,[85,86] typeof[87,93] name[94,95] ,[95,96] name[97,98] ][98,99] ;[99,100] }[101,102] function[103,111] name[112,114] ([114,115] name[115,116] ,[116,117] name[118,119] )[119,120] {[121,122] return[124,130] [[131,132] typeof[132,138] name[139,140] ,[140,141] name[142,143] ,[143,144] name[145,146] ][146,147] ;[147,148] }[149,150] name[151,161] .[161,162] name[162,171] =[172,173] [[174,175] name[175,177] ,[177,178] name[179,181] ,[181,182] name[183,185] ][185,186] ;[186,187] name[188,195] .[195,196] name[196,199] ([199,200] name[200,202] ([202,203] num[203,204] ,[204,205] num[206,207] )[207,208] ,[208,209] name[210,212] ([212,213] num[213,214] ,[214,215] num[216,217] )[217,218] ,[218,219] name[220,222] ([222,223] num[223,224] ,[224,225] num[226,227] )[227,228] )[228,229] ;[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: FunctionDeclaration[0,38]
    id: Identifier[9,11] name="f1"
    params[0]: Identifier[12,13] name="x"
    params[1]: Identifier[15,16] name="y"
    body: BlockStatement[18,38]
      body: ReturnStatement[21,36]
        argument: ArrayExpression[28,35]
          elements: BinaryExpression[29,34] operator="+"
            left: Identifier[29,30] name="x"
            right: Identifier[33,34] name="y"
  body[1]: FunctionDeclaration[39,102]
    id: Identifier[48,50] name="f2"
    params[0]: Identifier[51,52] name="x"
    params[1]: Identifier[54,55] name="y"
    body: BlockStatement[57,102]
      body[0]: VariableDeclaration[60,74] kind="var"
        declarations: VariableDeclarator[64,73]
          id: Identifier[64,65] name="z"
          init: BinaryExpression[68,73] operator="+"
            left: Identifier[68,69] name="x"
            right: Identifier[72,73] name="y"
      body[1]: ReturnStatement[76,100]
        argument: ArrayExpression[83,99]
          elements[0]: Identifier[84,85] name="x"
          elements[1]: UnaryExpression[87,95] prefix operator="typeof"
            argument: Identifier[94,95] name="x"
          elements[2]: Identifier[97,98] name="z"
  body[2]: FunctionDeclaration[103,150]
    id: Identifier[112,114] name="f3"
    params[0]: Identifier[115,116] name="x"
    params[1]: Identifier[118,119] name="y"
    body: BlockStatement[121,150]
      body: ReturnStatement[124,148]
        argument: ArrayExpression[131,147]
          elements[0]: UnaryExpression[132,140] prefix operator="typeof"
            argument: Identifier[139,140] name="f"
          elements[1]: Identifier[142,143] name="x"
          elements[2]: Identifier[145,146] name="y"
  body[3]: ExpressionStatement[151,187]
    expression: AssignmentExpression[151,186] operator="="
      left: MemberExpression[151,171]
        object: Identifier[151,161] name="globalThis"
        property: Identifier[162,171] name="functions"
      right: ArrayExpression[174,186]
        elements[0]: Identifier[175,177] name="f1"
        elements[1]: Identifier[179,181] name="f2"
        elements[2]: Identifier[183,185] name="f3"
  body[4]: ExpressionStatement[188,230]
    expression: CallExpression[188,229]
      callee: MemberExpression[188,199]
        object: Identifier[188,195] name="console"
        property: Identifier[196,199] name="log"
      arguments[0]: CallExpression[200,208]
        callee: Identifier[200,202] name="f1"
        arguments[0]: Literal[203,204] value=1 raw="1"
        arguments[1]: Literal[206,207] value=2 raw="2"
      arguments[1]: CallExpression[210,218]
        callee: Identifier[210,212] name="f2"
        arguments[0]: Literal[213,214] value=3 raw="3"
        arguments[1]: Literal[216,217] value=4 raw="4"
      arguments[2]: CallExpression[220,228]
        callee: Identifier[220,222] name="f3"
        arguments[0]: Literal[223,224] value=5 raw="5"
        arguments[1]: Literal[226,227] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
function f1(x, y) {
  return [x + y];
}
function f2(x, y) {
  var z = x + y;
  return [x, typeof x, z];
}
function f3(x, y) {
  return [typeof f, x, y];
}
globalThis.functions = [f1, f2, f3];
console.log(f1(1, 2), f2(3, 4), f3(5, 6));
```

## prints {"mode":"minify"}: code

```
function f1(x,y){return[x+y]}function f2(x,y){var z=x+y;return[x,typeof x,z]}function f3(x,y){return[typeof f,x,y]}globalThis.functions=[f1,f2,f3];console.log(f1(1,2),f2(3,4),f3(5,6));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function f1(n,o){return[n+o]}function f2(n,o){return[n,typeof n,n+o]}function f3(n,o){return[typeof f,n,o]}globalThis.functions=[f1,f2,f3],console.log(f1(1,2),f2(3,4),f3(5,6));
```

## prints {"mode":"copy"}: code

```
function f1(x, y) {
	return [x + y];
}
function f2(x, y) {
	var z = x + y;
	return [x, typeof x, z];
}
function f3(x, y) {
	return [typeof f, x, y];
}
globalThis.functions = [f1, f2, f3];
console.log(f1(1, 2), f2(3, 4), f3(5, 6));

```
