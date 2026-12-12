## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] var[15,18] name[19,20] =[21,22] {[23,24] name[25,26] :[26,27] num[28,29] }[30,31] ;[31,32] function[33,41] name[42,43] ([43,44] name[44,45] )[45,46] {[47,48] name[50,54] .[54,55] name[55,59] ([59,60] name[60,61] )[61,62] ;[62,63] return[65,71] name[72,73] ;[73,74] }[75,76] name[77,78] ([78,79] num[79,80] )[80,81] ?[82,83] num[84,85] :[86,87] num[88,89] &&[90,92] ([93,94] name[94,95] .[95,96] name[96,97] =[98,99] num[100,101] )[101,102] ;[102,103] name[104,105] ([105,106] num[106,107] )[107,108] ?[109,110] num[111,112] :[113,114] num[115,116] &&[117,119] ([120,121] name[121,122] .[122,123] name[123,124] =[125,126] num[127,128] )[128,129] ;[129,130] name[131,132] ([132,133] num[133,134] )[134,135] ?[136,137] num[138,139] &&[140,142] ([143,144] name[144,145] .[145,146] name[146,147] =[148,149] num[150,151] )[151,152] :[153,154] num[155,156] ;[156,157] name[158,165] .[165,166] name[166,169] ([169,170] name[170,174] ,[174,175] name[176,177] )[177,178] ;[178,179] end=180
```

## parses: tree

```
Program[0,180] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: VariableDeclaration[15,32] kind="var"
    declarations: VariableDeclarator[19,31]
      id: Identifier[19,20] name="x"
      init: ObjectExpression[23,31]
        properties: Property[25,29] kind="init"
          key: Identifier[25,26] name="a"
          value: Literal[28,29] value=1 raw="1"
  body[2]: FunctionDeclaration[33,76]
    id: Identifier[42,43] name="f"
    params: Identifier[44,45] name="v"
    body: BlockStatement[47,76]
      body[0]: ExpressionStatement[50,63]
        expression: CallExpression[50,62]
          callee: MemberExpression[50,59]
            object: Identifier[50,54] name="seen"
            property: Identifier[55,59] name="push"
          arguments: Identifier[60,61] name="v"
      body[1]: ReturnStatement[65,74]
        argument: Identifier[72,73] name="v"
  body[3]: ExpressionStatement[77,103]
    expression: ConditionalExpression[77,102]
      test: CallExpression[77,81]
        callee: Identifier[77,78] name="f"
        arguments: Literal[79,80] value=0 raw="0"
      consequent: Literal[84,85] value=0 raw="0"
      alternate: LogicalExpression[88,102] operator="&&"
        left: Literal[88,89] value=1 raw="1"
        right: AssignmentExpression[94,101] operator="="
          left: MemberExpression[94,97]
            object: Identifier[94,95] name="x"
            property: Identifier[96,97] name="a"
          right: Literal[100,101] value=2 raw="2"
  body[4]: ExpressionStatement[104,130]
    expression: ConditionalExpression[104,129]
      test: CallExpression[104,108]
        callee: Identifier[104,105] name="f"
        arguments: Literal[106,107] value=1 raw="1"
      consequent: Literal[111,112] value=0 raw="0"
      alternate: LogicalExpression[115,129] operator="&&"
        left: Literal[115,116] value=1 raw="1"
        right: AssignmentExpression[121,128] operator="="
          left: MemberExpression[121,124]
            object: Identifier[121,122] name="x"
            property: Identifier[123,124] name="a"
          right: Literal[127,128] value=3 raw="3"
  body[5]: ExpressionStatement[131,157]
    expression: ConditionalExpression[131,156]
      test: CallExpression[131,135]
        callee: Identifier[131,132] name="f"
        arguments: Literal[133,134] value=1 raw="1"
      consequent: LogicalExpression[138,152] operator="&&"
        left: Literal[138,139] value=1 raw="1"
        right: AssignmentExpression[144,151] operator="="
          left: MemberExpression[144,147]
            object: Identifier[144,145] name="x"
            property: Identifier[146,147] name="b"
          right: Literal[150,151] value=4 raw="4"
      alternate: Literal[155,156] value=0 raw="0"
  body[6]: ExpressionStatement[158,179]
    expression: CallExpression[158,178]
      callee: MemberExpression[158,169]
        object: Identifier[158,165] name="console"
        property: Identifier[166,169] name="log"
      arguments[0]: Identifier[170,174] name="seen"
      arguments[1]: Identifier[176,177] name="x"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
var x = { a: 1 };
function f(v) {
  seen.push(v);
  return v;
}
f(0) ? 0 : 1 && (x.a = 2);
f(1) ? 0 : 1 && (x.a = 3);
f(1) ? 1 && (x.b = 4) : 0;
console.log(seen, x);
```

## prints {"mode":"minify"}: code

```
var seen=[];var x={a:1};function f(v){seen.push(v);return v}f(0)?0:1&&(x.a=2);f(1)?0:1&&(x.a=3);f(1)?1&&(x.b=4):0;console.log(seen,x);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[],x={a:1};function f(v){return seen.push(v),v}f(0)||(x.a=2),f(1)||(x.a=3),f(1)&&(x.b=4),console.log(seen,x);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[],x={a:1};function f(e){return seen.push(e),e}f(0)||(x.a=2),f(1)||(x.a=3),f(1)&&(x.b=4),console.log(seen,x);
```

## prints {"mode":"copy"}: code

```
var seen = [];
var x = { a: 1 };
function f(v) {
	seen.push(v);
	return v;
}
f(0) ? 0 : 1 && (x.a = 2);
f(1) ? 0 : 1 && (x.a = 3);
f(1) ? 1 && (x.b = 4) : 0;
console.log(seen, x);

```
