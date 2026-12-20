## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] [[12,13] void[13,17] num[18,19] ][19,20] +/-[21,22] string[23,26|24,25]="a" ,[26,27] [[28,29] null[29,33] ,[33,34] void[35,39] num[40,41] ][41,42] +/-[43,44] string[45,48|46,47]="b" ,[48,49] [[50,51] name[51,60] ,[60,61] num[62,63] ][63,64] +/-[65,66] string[67,69|68,68]="" ,[69,70] [[71,72] void[72,76] name[77,78] ([78,79] )[79,80] ][80,81] +/-[82,83] string[84,87|85,86]="c" ,[87,88] [[89,90] ([90,91] ([91,92] )[92,93] =>[94,96] {[97,98] }[98,99] )[99,100] ([100,101] )[101,102] ][102,103] +/-[104,105] string[106,109|107,108]="d" )[109,110] ;[110,111] function[112,120] name[121,122] ([122,123] name[123,132] )[132,133] {[134,135] return[136,142] [[143,144] name[144,153] ][153,154] +/-[155,156] string[157,159|158,158]="" ;[159,160] }[161,162] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body[0]: ExpressionStatement[0,111]
    expression: CallExpression[0,110]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: BinaryExpression[12,26] operator="+"
        left: ArrayExpression[12,20]
          elements: UnaryExpression[13,19] prefix operator="void"
            argument: Literal[18,19] value=0 raw="0"
        right: Literal[23,26] value="a" raw="\"a\""
      arguments[1]: BinaryExpression[28,48] operator="+"
        left: ArrayExpression[28,42]
          elements[0]: Literal[29,33] raw="null"
          elements[1]: UnaryExpression[35,41] prefix operator="void"
            argument: Literal[40,41] value=0 raw="0"
        right: Literal[45,48] value="b" raw="\"b\""
      arguments[2]: BinaryExpression[50,69] operator="+"
        left: ArrayExpression[50,64]
          elements[0]: Identifier[51,60] name="undefined"
          elements[1]: Literal[62,63] value=1 raw="1"
        right: Literal[67,69] raw="\"\""
      arguments[3]: BinaryExpression[71,87] operator="+"
        left: ArrayExpression[71,81]
          elements: UnaryExpression[72,80] prefix operator="void"
            argument: CallExpression[77,80]
              callee: Identifier[77,78] name="g"
        right: Literal[84,87] value="c" raw="\"c\""
      arguments[4]: BinaryExpression[89,109] operator="+"
        left: ArrayExpression[89,103]
          elements: CallExpression[90,102]
            callee: ArrowFunctionExpression[91,99]
              body: BlockStatement[97,99]
        right: Literal[106,109] value="d" raw="\"d\""
  body[1]: FunctionDeclaration[112,162]
    id: Identifier[121,122] name="f"
    params: Identifier[123,132] name="undefined"
    body: BlockStatement[134,162]
      body: ReturnStatement[136,160]
        argument: BinaryExpression[143,159] operator="+"
          left: ArrayExpression[143,154]
            elements: Identifier[144,153] name="undefined"
          right: Literal[157,159] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
console.log(
  [void 0] + "a",
  [null, void 0] + "b",
  [undefined, 1] + "",
  [void g()] + "c",
  [(() => {})()] + "d"
);
function f(undefined) {
  return [undefined] + "";
}
```

## prints {"mode":"minify"}: code

```
console.log([void 0]+"a",[null,void 0]+"b",[undefined,1]+"",[void g()]+"c",[(()=>{})()]+"d");function f(undefined){return[undefined]+""}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
console.log("a",",b",",1",[void g()]+"c","d");function f(n){return[n]+""}
```

## prints {"mode":"copy"}: code

```
console.log([void 0] + "a", [null, void 0] + "b", [undefined, 1] + "", [void g()] + "c", [(() => {})()] + "d");
function f(undefined) { return [undefined] + ""; }

```
