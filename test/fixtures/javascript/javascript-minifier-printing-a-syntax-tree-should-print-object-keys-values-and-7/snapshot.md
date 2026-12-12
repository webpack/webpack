## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] [[12,13] ][13,14] instanceof[15,25] name[26,32] )[32,33] ;[33,34] name[34,41] .[41,42] name[42,45] ([45,46] name[46,52] .[52,53] name[53,57] ([57,58] {[58,59] name[59,60] :[60,61] num[61,62] ,[62,63] name[63,64] :[64,65] num[65,66] }[66,67] )[67,68] .[68,69] name[69,73] ([73,74] )[74,75] ,[75,76] name[77,83] .[83,84] name[84,90] ([90,91] {[91,92] name[92,93] :[93,94] num[94,95] }[95,96] )[96,97] .[97,98] name[98,102] ([102,103] )[103,104] ,[104,105] name[106,112] .[112,113] name[113,120] ([120,121] {[121,122] name[122,123] :[123,124] num[124,125] }[125,126] )[126,127] .[127,128] name[128,132] ([132,133] )[133,134] )[134,135] ;[135,136] end=136
```

## parses: tree

```
Program[0,136] sourceType="module"
  body[0]: ExpressionStatement[0,34]
    expression: CallExpression[0,33]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: BinaryExpression[12,32] operator="instanceof"
        left: ArrayExpression[12,14]
        right: Identifier[26,32] name="Object"
  body[1]: ExpressionStatement[34,136]
    expression: CallExpression[34,135]
      callee: MemberExpression[34,45]
        object: Identifier[34,41] name="console"
        property: Identifier[42,45] name="log"
      arguments[0]: CallExpression[46,75]
        callee: MemberExpression[46,73]
          object: CallExpression[46,68]
            callee: MemberExpression[46,57]
              object: Identifier[46,52] name="Object"
              property: Identifier[53,57] name="keys"
            arguments: ObjectExpression[58,67]
              properties[0]: Property[59,62] kind="init"
                key: Identifier[59,60] name="a"
                value: Literal[61,62] value=1 raw="1"
              properties[1]: Property[63,66] kind="init"
                key: Identifier[63,64] name="b"
                value: Literal[65,66] value=2 raw="2"
          property: Identifier[69,73] name="join"
      arguments[1]: CallExpression[77,104]
        callee: MemberExpression[77,102]
          object: CallExpression[77,97]
            callee: MemberExpression[77,90]
              object: Identifier[77,83] name="Object"
              property: Identifier[84,90] name="values"
            arguments: ObjectExpression[91,96]
              properties: Property[92,95] kind="init"
                key: Identifier[92,93] name="a"
                value: Literal[94,95] value=3 raw="3"
          property: Identifier[98,102] name="join"
      arguments[2]: CallExpression[106,134]
        callee: MemberExpression[106,132]
          object: CallExpression[106,127]
            callee: MemberExpression[106,120]
              object: Identifier[106,112] name="Object"
              property: Identifier[113,120] name="entries"
            arguments: ObjectExpression[121,126]
              properties: Property[122,125] kind="init"
                key: Identifier[122,123] name="c"
                value: Literal[124,125] value=4 raw="4"
          property: Identifier[128,132] name="join"
```

## prints {"mode":"beautify"}: code

```
console.log([] instanceof Object);
console.log(
  Object.keys({ a: 1, b: 2 }).join(),
  Object.values({ a: 3 }).join(),
  Object.entries({ c: 4 }).join()
);
```

## prints {"mode":"minify"}: code

```
console.log([]instanceof Object);console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log([]instanceof Object),console.log("a,b",Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"copy"}: code

```
console.log([] instanceof Object);console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());
```
