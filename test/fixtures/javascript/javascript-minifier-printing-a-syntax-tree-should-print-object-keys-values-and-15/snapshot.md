## tokenizes: tokens

```
for[0,3] ([4,5] name[5,11] .[11,12] name[12,16] name[17,19] [[20,21] function[21,29] ([29,30] )[30,31] {[31,32] return[32,38] [[39,40] string[40,43|41,42]="z" ][43,44] }[44,45] ][45,46] )[46,47] ;[47,48] name[48,55] .[55,56] name[56,59] ([59,60] name[60,66] .[66,67] name[67,71] ([71,72] {[72,73] name[73,74] :[74,75] num[75,76] ,[76,77] name[77,78] :[78,79] num[79,80] }[80,81] )[81,82] .[82,83] name[83,87] ([87,88] )[88,89] ,[89,90] name[91,97] .[97,98] name[98,104] ([104,105] {[105,106] name[106,107] :[107,108] num[108,109] }[109,110] )[110,111] .[111,112] name[112,116] ([116,117] )[117,118] ,[118,119] name[120,126] .[126,127] name[127,134] ([134,135] {[135,136] name[136,137] :[137,138] num[138,139] }[139,140] )[140,141] .[141,142] name[142,146] ([146,147] )[147,148] )[148,149] ;[149,150] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body[0]: ForOfStatement[0,48]
    left: MemberExpression[5,16]
      object: Identifier[5,11] name="Object"
      property: Identifier[12,16] name="keys"
    right: ArrayExpression[20,46]
      elements: FunctionExpression[21,45]
        body: BlockStatement[31,45]
          body: ReturnStatement[32,44]
            argument: ArrayExpression[39,44]
              elements: Literal[40,43] value="z" raw="'z'"
    body: EmptyStatement[47,48]
  body[1]: ExpressionStatement[48,150]
    expression: CallExpression[48,149]
      callee: MemberExpression[48,59]
        object: Identifier[48,55] name="console"
        property: Identifier[56,59] name="log"
      arguments[0]: CallExpression[60,89]
        callee: MemberExpression[60,87]
          object: CallExpression[60,82]
            callee: MemberExpression[60,71]
              object: Identifier[60,66] name="Object"
              property: Identifier[67,71] name="keys"
            arguments: ObjectExpression[72,81]
              properties[0]: Property[73,76] kind="init"
                key: Identifier[73,74] name="a"
                value: Literal[75,76] value=1 raw="1"
              properties[1]: Property[77,80] kind="init"
                key: Identifier[77,78] name="b"
                value: Literal[79,80] value=2 raw="2"
          property: Identifier[83,87] name="join"
      arguments[1]: CallExpression[91,118]
        callee: MemberExpression[91,116]
          object: CallExpression[91,111]
            callee: MemberExpression[91,104]
              object: Identifier[91,97] name="Object"
              property: Identifier[98,104] name="values"
            arguments: ObjectExpression[105,110]
              properties: Property[106,109] kind="init"
                key: Identifier[106,107] name="a"
                value: Literal[108,109] value=3 raw="3"
          property: Identifier[112,116] name="join"
      arguments[2]: CallExpression[120,148]
        callee: MemberExpression[120,146]
          object: CallExpression[120,141]
            callee: MemberExpression[120,134]
              object: Identifier[120,126] name="Object"
              property: Identifier[127,134] name="entries"
            arguments: ObjectExpression[135,140]
              properties: Property[136,139] kind="init"
                key: Identifier[136,137] name="c"
                value: Literal[138,139] value=4 raw="4"
          property: Identifier[142,146] name="join"
```

## prints {"mode":"beautify"}: code

```
for (
  Object.keys of [
    function () {
      return ["z"];
    }
  ]
) ;
console.log(
  Object.keys({ a: 1, b: 2 }).join(),
  Object.values({ a: 3 }).join(),
  Object.entries({ c: 4 }).join()
);
```

## prints {"mode":"minify"}: code

```
for(Object.keys of[function(){return["z"]}]);console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
for(Object.keys of[function(){return["z"]}]);console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"copy"}: code

```
for (Object.keys of [function(){return ['z']}]);console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());
```
