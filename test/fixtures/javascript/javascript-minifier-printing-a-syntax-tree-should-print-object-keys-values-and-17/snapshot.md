## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] delete[12,18] name[19,25] .[25,26] name[26,28] )[28,29] ;[29,30] name[30,37] .[37,38] name[38,41] ([41,42] name[42,48] .[48,49] name[49,53] ([53,54] {[54,55] name[55,56] :[56,57] num[57,58] ,[58,59] name[59,60] :[60,61] num[61,62] }[62,63] )[63,64] .[64,65] name[65,69] ([69,70] )[70,71] ,[71,72] name[73,79] .[79,80] name[80,86] ([86,87] {[87,88] name[88,89] :[89,90] num[90,91] }[91,92] )[92,93] .[93,94] name[94,98] ([98,99] )[99,100] ,[100,101] name[102,108] .[108,109] name[109,116] ([116,117] {[117,118] name[118,119] :[119,120] num[120,121] }[121,122] )[122,123] .[123,124] name[124,128] ([128,129] )[129,130] )[130,131] ;[131,132] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body[0]: ExpressionStatement[0,30]
    expression: CallExpression[0,29]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: UnaryExpression[12,28] prefix operator="delete"
        argument: MemberExpression[19,28]
          object: Identifier[19,25] name="Object"
          property: Identifier[26,28] name="zz"
  body[1]: ExpressionStatement[30,132]
    expression: CallExpression[30,131]
      callee: MemberExpression[30,41]
        object: Identifier[30,37] name="console"
        property: Identifier[38,41] name="log"
      arguments[0]: CallExpression[42,71]
        callee: MemberExpression[42,69]
          object: CallExpression[42,64]
            callee: MemberExpression[42,53]
              object: Identifier[42,48] name="Object"
              property: Identifier[49,53] name="keys"
            arguments: ObjectExpression[54,63]
              properties[0]: Property[55,58] kind="init"
                key: Identifier[55,56] name="a"
                value: Literal[57,58] value=1 raw="1"
              properties[1]: Property[59,62] kind="init"
                key: Identifier[59,60] name="b"
                value: Literal[61,62] value=2 raw="2"
          property: Identifier[65,69] name="join"
      arguments[1]: CallExpression[73,100]
        callee: MemberExpression[73,98]
          object: CallExpression[73,93]
            callee: MemberExpression[73,86]
              object: Identifier[73,79] name="Object"
              property: Identifier[80,86] name="values"
            arguments: ObjectExpression[87,92]
              properties: Property[88,91] kind="init"
                key: Identifier[88,89] name="a"
                value: Literal[90,91] value=3 raw="3"
          property: Identifier[94,98] name="join"
      arguments[2]: CallExpression[102,130]
        callee: MemberExpression[102,128]
          object: CallExpression[102,123]
            callee: MemberExpression[102,116]
              object: Identifier[102,108] name="Object"
              property: Identifier[109,116] name="entries"
            arguments: ObjectExpression[117,122]
              properties: Property[118,121] kind="init"
                key: Identifier[118,119] name="c"
                value: Literal[120,121] value=4 raw="4"
          property: Identifier[124,128] name="join"
```

## prints {"mode":"beautify"}: code

```
console.log(delete Object.zz);
console.log(
  Object.keys({ a: 1, b: 2 }).join(),
  Object.values({ a: 3 }).join(),
  Object.entries({ c: 4 }).join()
);
```

## prints {"mode":"minify"}: code

```
console.log(delete Object.zz);console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(delete Object.zz),console.log("a,b",Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"copy"}: code

```
console.log(delete Object.zz);console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());
```
