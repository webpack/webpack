## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] )[22,23] {[24,25] return[27,33] name[34,39] ==/!=/===/!==[40,43] null[44,48] &&[49,51] typeof[52,58] name[59,64] ==/!=/===/!==[65,68] string[69,80|70,79]="undefined" ;[80,81] }[82,83] name[84,91] .[91,92] name[92,95] ([95,96] [[96,97] null[97,101] ,[101,102] name[103,112] ,[112,113] false[114,119] ,[119,120] num[121,122] ,[122,123] {[124,125] }[125,126] ][126,127] .[127,128] name[128,131] ([131,132] name[132,139] )[139,140] .[140,141] name[141,145] ([145,146] )[146,147] )[147,148] ;[148,149] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body[0]: FunctionDeclaration[0,83]
    id: Identifier[9,16] name="present"
    params: Identifier[17,22] name="input"
    body: BlockStatement[24,83]
      body: ReturnStatement[27,81]
        argument: LogicalExpression[34,80] operator="&&"
          left: BinaryExpression[34,48] operator="!=="
            left: Identifier[34,39] name="input"
            right: Literal[44,48] raw="null"
          right: BinaryExpression[52,80] operator="!=="
            left: UnaryExpression[52,64] prefix operator="typeof"
              argument: Identifier[59,64] name="input"
            right: Literal[69,80] value="undefined" raw="\"undefined\""
  body[1]: ExpressionStatement[84,149]
    expression: CallExpression[84,148]
      callee: MemberExpression[84,95]
        object: Identifier[84,91] name="console"
        property: Identifier[92,95] name="log"
      arguments: CallExpression[96,147]
        callee: MemberExpression[96,145]
          object: CallExpression[96,140]
            callee: MemberExpression[96,131]
              object: ArrayExpression[96,127]
                elements[0]: Literal[97,101] raw="null"
                elements[1]: Identifier[103,112] name="undefined"
                elements[2]: Literal[114,119] value=false raw="false"
                elements[3]: Literal[121,122] value=0 raw="0"
                elements[4]: ObjectExpression[124,126]
              property: Identifier[128,131] name="map"
            arguments: Identifier[132,139] name="present"
          property: Identifier[141,145] name="join"
```

## prints {"mode":"beautify"}: code

```
function present(input) {
  return input !== null && typeof input !== "undefined";
}
console.log([null, undefined, false, 0, {}].map(present).join());
```

## prints {"mode":"minify"}: code

```
function present(input){return input!==null&&typeof input!=="undefined"}console.log([null,undefined,false,0,{}].map(present).join());
```

## prints {"mode":"minify","compress":{},"mangle":{},"ecma":2020}: code

```
function present(n){return n!=null}console.log([null,void 0,!1,0,{}].map(present).join());
```

## prints {"mode":"copy"}: code

```
function present(input) {
	return input !== null && typeof input !== "undefined";
}
console.log([null, undefined, false, 0, {}].map(present).join());

```
