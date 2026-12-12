## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] typeof[12,18] name[19,25] )[25,26] ;[26,27] name[27,34] .[34,35] name[35,38] ([38,39] name[39,45] .[45,46] name[46,50] ([50,51] {[51,52] name[52,53] :[53,54] num[54,55] ,[55,56] name[56,57] :[57,58] num[58,59] }[59,60] )[60,61] .[61,62] name[62,66] ([66,67] )[67,68] ,[68,69] name[70,76] .[76,77] name[77,83] ([83,84] {[84,85] name[85,86] :[86,87] num[87,88] }[88,89] )[89,90] .[90,91] name[91,95] ([95,96] )[96,97] ,[97,98] name[99,105] .[105,106] name[106,113] ([113,114] {[114,115] name[115,116] :[116,117] num[117,118] }[118,119] )[119,120] .[120,121] name[121,125] ([125,126] )[126,127] )[127,128] ;[128,129] end=129
```

## parses: tree

```
Program[0,129] sourceType="module"
  body[0]: ExpressionStatement[0,27]
    expression: CallExpression[0,26]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: UnaryExpression[12,25] prefix operator="typeof"
        argument: Identifier[19,25] name="Object"
  body[1]: ExpressionStatement[27,129]
    expression: CallExpression[27,128]
      callee: MemberExpression[27,38]
        object: Identifier[27,34] name="console"
        property: Identifier[35,38] name="log"
      arguments[0]: CallExpression[39,68]
        callee: MemberExpression[39,66]
          object: CallExpression[39,61]
            callee: MemberExpression[39,50]
              object: Identifier[39,45] name="Object"
              property: Identifier[46,50] name="keys"
            arguments: ObjectExpression[51,60]
              properties[0]: Property[52,55] kind="init"
                key: Identifier[52,53] name="a"
                value: Literal[54,55] value=1 raw="1"
              properties[1]: Property[56,59] kind="init"
                key: Identifier[56,57] name="b"
                value: Literal[58,59] value=2 raw="2"
          property: Identifier[62,66] name="join"
      arguments[1]: CallExpression[70,97]
        callee: MemberExpression[70,95]
          object: CallExpression[70,90]
            callee: MemberExpression[70,83]
              object: Identifier[70,76] name="Object"
              property: Identifier[77,83] name="values"
            arguments: ObjectExpression[84,89]
              properties: Property[85,88] kind="init"
                key: Identifier[85,86] name="a"
                value: Literal[87,88] value=3 raw="3"
          property: Identifier[91,95] name="join"
      arguments[2]: CallExpression[99,127]
        callee: MemberExpression[99,125]
          object: CallExpression[99,120]
            callee: MemberExpression[99,113]
              object: Identifier[99,105] name="Object"
              property: Identifier[106,113] name="entries"
            arguments: ObjectExpression[114,119]
              properties: Property[115,118] kind="init"
                key: Identifier[115,116] name="c"
                value: Literal[117,118] value=4 raw="4"
          property: Identifier[121,125] name="join"
```

## prints {"mode":"beautify"}: code

```
console.log(typeof Object);
console.log(
  Object.keys({ a: 1, b: 2 }).join(),
  Object.values({ a: 3 }).join(),
  Object.entries({ c: 4 }).join()
);
```

## prints {"mode":"minify"}: code

```
console.log(typeof Object);console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(typeof Object),console.log("a,b",Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"copy"}: code

```
console.log(typeof Object);console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());
```
