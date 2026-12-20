## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] !/~[12,13] name[13,19] )[19,20] ;[20,21] name[21,28] .[28,29] name[29,32] ([32,33] name[33,39] .[39,40] name[40,44] ([44,45] {[45,46] name[46,47] :[47,48] num[48,49] ,[49,50] name[50,51] :[51,52] num[52,53] }[53,54] )[54,55] .[55,56] name[56,60] ([60,61] )[61,62] ,[62,63] name[64,70] .[70,71] name[71,77] ([77,78] {[78,79] name[79,80] :[80,81] num[81,82] }[82,83] )[83,84] .[84,85] name[85,89] ([89,90] )[90,91] ,[91,92] name[93,99] .[99,100] name[100,107] ([107,108] {[108,109] name[109,110] :[110,111] num[111,112] }[112,113] )[113,114] .[114,115] name[115,119] ([119,120] )[120,121] )[121,122] ;[122,123] end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: CallExpression[0,20]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: UnaryExpression[12,19] prefix operator="!"
        argument: Identifier[13,19] name="Object"
  body[1]: ExpressionStatement[21,123]
    expression: CallExpression[21,122]
      callee: MemberExpression[21,32]
        object: Identifier[21,28] name="console"
        property: Identifier[29,32] name="log"
      arguments[0]: CallExpression[33,62]
        callee: MemberExpression[33,60]
          object: CallExpression[33,55]
            callee: MemberExpression[33,44]
              object: Identifier[33,39] name="Object"
              property: Identifier[40,44] name="keys"
            arguments: ObjectExpression[45,54]
              properties[0]: Property[46,49] kind="init"
                key: Identifier[46,47] name="a"
                value: Literal[48,49] value=1 raw="1"
              properties[1]: Property[50,53] kind="init"
                key: Identifier[50,51] name="b"
                value: Literal[52,53] value=2 raw="2"
          property: Identifier[56,60] name="join"
      arguments[1]: CallExpression[64,91]
        callee: MemberExpression[64,89]
          object: CallExpression[64,84]
            callee: MemberExpression[64,77]
              object: Identifier[64,70] name="Object"
              property: Identifier[71,77] name="values"
            arguments: ObjectExpression[78,83]
              properties: Property[79,82] kind="init"
                key: Identifier[79,80] name="a"
                value: Literal[81,82] value=3 raw="3"
          property: Identifier[85,89] name="join"
      arguments[2]: CallExpression[93,121]
        callee: MemberExpression[93,119]
          object: CallExpression[93,114]
            callee: MemberExpression[93,107]
              object: Identifier[93,99] name="Object"
              property: Identifier[100,107] name="entries"
            arguments: ObjectExpression[108,113]
              properties: Property[109,112] kind="init"
                key: Identifier[109,110] name="c"
                value: Literal[111,112] value=4 raw="4"
          property: Identifier[115,119] name="join"
```

## prints {"mode":"beautify"}: code

```
console.log(!Object);
console.log(
  Object.keys({ a: 1, b: 2 }).join(),
  Object.values({ a: 3 }).join(),
  Object.entries({ c: 4 }).join()
);
```

## prints {"mode":"minify"}: code

```
console.log(!Object);console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(!Object),console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"copy"}: code

```
console.log(!Object);console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());
```
