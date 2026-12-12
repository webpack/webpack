## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] [[7,8] name[8,14] .[14,15] name[15,19] ][19,20] :[20,21] num[21,22] }[22,23] ;[23,24] name[24,31] .[31,32] name[32,35] ([35,36] name[36,42] .[42,43] name[43,47] ([47,48] name[48,49] )[49,50] .[50,51] name[51,57] )[57,58] ;[58,59] name[59,66] .[66,67] name[67,70] ([70,71] name[71,77] .[77,78] name[78,82] ([82,83] {[83,84] name[84,85] :[85,86] num[86,87] ,[87,88] name[88,89] :[89,90] num[90,91] }[91,92] )[92,93] .[93,94] name[94,98] ([98,99] )[99,100] ,[100,101] name[102,108] .[108,109] name[109,115] ([115,116] {[116,117] name[117,118] :[118,119] num[119,120] }[120,121] )[121,122] .[122,123] name[123,127] ([127,128] )[128,129] ,[129,130] name[131,137] .[137,138] name[138,145] ([145,146] {[146,147] name[147,148] :[148,149] num[149,150] }[150,151] )[151,152] .[152,153] name[153,157] ([157,158] )[158,159] )[159,160] ;[160,161] end=161
```

## parses: tree

```
Program[0,161] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="var"
    declarations: VariableDeclarator[4,23]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,23]
        properties: Property[7,22] computed kind="init"
          key: MemberExpression[8,19]
            object: Identifier[8,14] name="Object"
            property: Identifier[15,19] name="keys"
          value: Literal[21,22] value=1 raw="1"
  body[1]: ExpressionStatement[24,59]
    expression: CallExpression[24,58]
      callee: MemberExpression[24,35]
        object: Identifier[24,31] name="console"
        property: Identifier[32,35] name="log"
      arguments: MemberExpression[36,57]
        object: CallExpression[36,50]
          callee: MemberExpression[36,47]
            object: Identifier[36,42] name="Object"
            property: Identifier[43,47] name="keys"
          arguments: Identifier[48,49] name="o"
        property: Identifier[51,57] name="length"
  body[2]: ExpressionStatement[59,161]
    expression: CallExpression[59,160]
      callee: MemberExpression[59,70]
        object: Identifier[59,66] name="console"
        property: Identifier[67,70] name="log"
      arguments[0]: CallExpression[71,100]
        callee: MemberExpression[71,98]
          object: CallExpression[71,93]
            callee: MemberExpression[71,82]
              object: Identifier[71,77] name="Object"
              property: Identifier[78,82] name="keys"
            arguments: ObjectExpression[83,92]
              properties[0]: Property[84,87] kind="init"
                key: Identifier[84,85] name="a"
                value: Literal[86,87] value=1 raw="1"
              properties[1]: Property[88,91] kind="init"
                key: Identifier[88,89] name="b"
                value: Literal[90,91] value=2 raw="2"
          property: Identifier[94,98] name="join"
      arguments[1]: CallExpression[102,129]
        callee: MemberExpression[102,127]
          object: CallExpression[102,122]
            callee: MemberExpression[102,115]
              object: Identifier[102,108] name="Object"
              property: Identifier[109,115] name="values"
            arguments: ObjectExpression[116,121]
              properties: Property[117,120] kind="init"
                key: Identifier[117,118] name="a"
                value: Literal[119,120] value=3 raw="3"
          property: Identifier[123,127] name="join"
      arguments[2]: CallExpression[131,159]
        callee: MemberExpression[131,157]
          object: CallExpression[131,152]
            callee: MemberExpression[131,145]
              object: Identifier[131,137] name="Object"
              property: Identifier[138,145] name="entries"
            arguments: ObjectExpression[146,151]
              properties: Property[147,150] kind="init"
                key: Identifier[147,148] name="c"
                value: Literal[149,150] value=4 raw="4"
          property: Identifier[153,157] name="join"
```

## prints {"mode":"beautify"}: code

```
var o = { [Object.keys]: 1 };
console.log(Object.keys(o).length);
console.log(
  Object.keys({ a: 1, b: 2 }).join(),
  Object.values({ a: 3 }).join(),
  Object.entries({ c: 4 }).join()
);
```

## prints {"mode":"minify"}: code

```
var o={[Object.keys]:1};console.log(Object.keys(o).length);console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var o={[Object.keys]:1};console.log(Object.keys(o).length),console.log("a,b",Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"copy"}: code

```
var o={[Object.keys]:1};console.log(Object.keys(o).length);console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());
```
