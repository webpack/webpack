## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] ([18,19] name[19,25] )[25,26] .[26,27] name[27,33] </>/<=/>=[34,35] num[36,37] )[37,38] ;[38,39] name[39,46] .[46,47] name[47,50] ([50,51] name[51,57] .[57,58] name[58,62] ([62,63] {[63,64] name[64,65] :[65,66] num[66,67] ,[67,68] name[68,69] :[69,70] num[70,71] }[71,72] )[72,73] .[73,74] name[74,78] ([78,79] )[79,80] ,[80,81] name[82,88] .[88,89] name[89,95] ([95,96] {[96,97] name[97,98] :[98,99] num[99,100] }[100,101] )[101,102] .[102,103] name[103,107] ([107,108] )[108,109] ,[109,110] name[111,117] .[117,118] name[118,125] ([125,126] {[126,127] name[127,128] :[128,129] num[129,130] }[130,131] )[131,132] .[132,133] name[133,137] ([137,138] )[138,139] )[139,140] ;[140,141] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: ExpressionStatement[0,39]
    expression: CallExpression[0,38]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: BinaryExpression[12,37] operator=">"
        left: MemberExpression[12,33]
          object: CallExpression[12,26]
            callee: Identifier[12,18] name="String"
            arguments: Identifier[19,25] name="Object"
          property: Identifier[27,33] name="length"
        right: Literal[36,37] value=0 raw="0"
  body[1]: ExpressionStatement[39,141]
    expression: CallExpression[39,140]
      callee: MemberExpression[39,50]
        object: Identifier[39,46] name="console"
        property: Identifier[47,50] name="log"
      arguments[0]: CallExpression[51,80]
        callee: MemberExpression[51,78]
          object: CallExpression[51,73]
            callee: MemberExpression[51,62]
              object: Identifier[51,57] name="Object"
              property: Identifier[58,62] name="keys"
            arguments: ObjectExpression[63,72]
              properties[0]: Property[64,67] kind="init"
                key: Identifier[64,65] name="a"
                value: Literal[66,67] value=1 raw="1"
              properties[1]: Property[68,71] kind="init"
                key: Identifier[68,69] name="b"
                value: Literal[70,71] value=2 raw="2"
          property: Identifier[74,78] name="join"
      arguments[1]: CallExpression[82,109]
        callee: MemberExpression[82,107]
          object: CallExpression[82,102]
            callee: MemberExpression[82,95]
              object: Identifier[82,88] name="Object"
              property: Identifier[89,95] name="values"
            arguments: ObjectExpression[96,101]
              properties: Property[97,100] kind="init"
                key: Identifier[97,98] name="a"
                value: Literal[99,100] value=3 raw="3"
          property: Identifier[103,107] name="join"
      arguments[2]: CallExpression[111,139]
        callee: MemberExpression[111,137]
          object: CallExpression[111,132]
            callee: MemberExpression[111,125]
              object: Identifier[111,117] name="Object"
              property: Identifier[118,125] name="entries"
            arguments: ObjectExpression[126,131]
              properties: Property[127,130] kind="init"
                key: Identifier[127,128] name="c"
                value: Literal[129,130] value=4 raw="4"
          property: Identifier[133,137] name="join"
```

## prints {"mode":"beautify"}: code

```
console.log(String(Object).length > 0);
console.log(
  Object.keys({ a: 1, b: 2 }).join(),
  Object.values({ a: 3 }).join(),
  Object.entries({ c: 4 }).join()
);
```

## prints {"mode":"minify"}: code

```
console.log(String(Object).length>0);console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(String(Object).length>0),console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"copy"}: code

```
console.log(String(Object).length > 0);console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());
```
