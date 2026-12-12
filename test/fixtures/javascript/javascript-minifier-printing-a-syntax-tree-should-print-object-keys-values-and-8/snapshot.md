## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] ([18,19] num[19,20] )[20,21] instanceof[22,32] name[33,39] )[39,40] ;[40,41] name[41,48] .[48,49] name[49,52] ([52,53] name[53,59] .[59,60] name[60,64] ([64,65] {[65,66] name[66,67] :[67,68] num[68,69] ,[69,70] name[70,71] :[71,72] num[72,73] }[73,74] )[74,75] .[75,76] name[76,80] ([80,81] )[81,82] ,[82,83] name[84,90] .[90,91] name[91,97] ([97,98] {[98,99] name[99,100] :[100,101] num[101,102] }[102,103] )[103,104] .[104,105] name[105,109] ([109,110] )[110,111] ,[111,112] name[113,119] .[119,120] name[120,127] ([127,128] {[128,129] name[129,130] :[130,131] num[131,132] }[132,133] )[133,134] .[134,135] name[135,139] ([139,140] )[140,141] )[141,142] ;[142,143] end=143
```

## parses: tree

```
Program[0,143] sourceType="module"
  body[0]: ExpressionStatement[0,41]
    expression: CallExpression[0,40]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: BinaryExpression[12,39] operator="instanceof"
        left: CallExpression[12,21]
          callee: Identifier[12,18] name="Object"
          arguments: Literal[19,20] value=1 raw="1"
        right: Identifier[33,39] name="Number"
  body[1]: ExpressionStatement[41,143]
    expression: CallExpression[41,142]
      callee: MemberExpression[41,52]
        object: Identifier[41,48] name="console"
        property: Identifier[49,52] name="log"
      arguments[0]: CallExpression[53,82]
        callee: MemberExpression[53,80]
          object: CallExpression[53,75]
            callee: MemberExpression[53,64]
              object: Identifier[53,59] name="Object"
              property: Identifier[60,64] name="keys"
            arguments: ObjectExpression[65,74]
              properties[0]: Property[66,69] kind="init"
                key: Identifier[66,67] name="a"
                value: Literal[68,69] value=1 raw="1"
              properties[1]: Property[70,73] kind="init"
                key: Identifier[70,71] name="b"
                value: Literal[72,73] value=2 raw="2"
          property: Identifier[76,80] name="join"
      arguments[1]: CallExpression[84,111]
        callee: MemberExpression[84,109]
          object: CallExpression[84,104]
            callee: MemberExpression[84,97]
              object: Identifier[84,90] name="Object"
              property: Identifier[91,97] name="values"
            arguments: ObjectExpression[98,103]
              properties: Property[99,102] kind="init"
                key: Identifier[99,100] name="a"
                value: Literal[101,102] value=3 raw="3"
          property: Identifier[105,109] name="join"
      arguments[2]: CallExpression[113,141]
        callee: MemberExpression[113,139]
          object: CallExpression[113,134]
            callee: MemberExpression[113,127]
              object: Identifier[113,119] name="Object"
              property: Identifier[120,127] name="entries"
            arguments: ObjectExpression[128,133]
              properties: Property[129,132] kind="init"
                key: Identifier[129,130] name="c"
                value: Literal[131,132] value=4 raw="4"
          property: Identifier[135,139] name="join"
```

## prints {"mode":"beautify"}: code

```
console.log(Object(1) instanceof Number);
console.log(
  Object.keys({ a: 1, b: 2 }).join(),
  Object.values({ a: 3 }).join(),
  Object.entries({ c: 4 }).join()
);
```

## prints {"mode":"minify"}: code

```
console.log(Object(1)instanceof Number);console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(Object(1)instanceof Number),console.log("a,b",Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"copy"}: code

```
console.log(Object(1) instanceof Number);console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());
```
