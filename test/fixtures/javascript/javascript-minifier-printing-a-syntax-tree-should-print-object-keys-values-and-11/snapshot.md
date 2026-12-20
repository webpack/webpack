## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,8] :[8,9] name[9,15] .[15,16] name[16,20] }[20,21] ;[21,22] name[22,29] .[29,30] name[30,33] ([33,34] name[34,35] .[35,36] name[36,37] ([37,38] {[38,39] name[39,40] :[40,41] num[41,42] }[42,43] )[43,44] .[44,45] name[45,49] ([49,50] )[50,51] )[51,52] ;[52,53] name[53,60] .[60,61] name[61,64] ([64,65] name[65,71] .[71,72] name[72,76] ([76,77] {[77,78] name[78,79] :[79,80] num[80,81] ,[81,82] name[82,83] :[83,84] num[84,85] }[85,86] )[86,87] .[87,88] name[88,92] ([92,93] )[93,94] ,[94,95] name[96,102] .[102,103] name[103,109] ([109,110] {[110,111] name[111,112] :[112,113] num[113,114] }[114,115] )[115,116] .[116,117] name[117,121] ([121,122] )[122,123] ,[123,124] name[125,131] .[131,132] name[132,139] ([139,140] {[140,141] name[141,142] :[142,143] num[143,144] }[144,145] )[145,146] .[146,147] name[147,151] ([151,152] )[152,153] )[153,154] ;[154,155] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,21]
        properties: Property[7,20] kind="init"
          key: Identifier[7,8] name="v"
          value: MemberExpression[9,20]
            object: Identifier[9,15] name="Object"
            property: Identifier[16,20] name="keys"
  body[1]: ExpressionStatement[22,53]
    expression: CallExpression[22,52]
      callee: MemberExpression[22,33]
        object: Identifier[22,29] name="console"
        property: Identifier[30,33] name="log"
      arguments: CallExpression[34,51]
        callee: MemberExpression[34,49]
          object: CallExpression[34,44]
            callee: MemberExpression[34,37]
              object: Identifier[34,35] name="o"
              property: Identifier[36,37] name="v"
            arguments: ObjectExpression[38,43]
              properties: Property[39,42] kind="init"
                key: Identifier[39,40] name="z"
                value: Literal[41,42] value=1 raw="1"
          property: Identifier[45,49] name="join"
  body[2]: ExpressionStatement[53,155]
    expression: CallExpression[53,154]
      callee: MemberExpression[53,64]
        object: Identifier[53,60] name="console"
        property: Identifier[61,64] name="log"
      arguments[0]: CallExpression[65,94]
        callee: MemberExpression[65,92]
          object: CallExpression[65,87]
            callee: MemberExpression[65,76]
              object: Identifier[65,71] name="Object"
              property: Identifier[72,76] name="keys"
            arguments: ObjectExpression[77,86]
              properties[0]: Property[78,81] kind="init"
                key: Identifier[78,79] name="a"
                value: Literal[80,81] value=1 raw="1"
              properties[1]: Property[82,85] kind="init"
                key: Identifier[82,83] name="b"
                value: Literal[84,85] value=2 raw="2"
          property: Identifier[88,92] name="join"
      arguments[1]: CallExpression[96,123]
        callee: MemberExpression[96,121]
          object: CallExpression[96,116]
            callee: MemberExpression[96,109]
              object: Identifier[96,102] name="Object"
              property: Identifier[103,109] name="values"
            arguments: ObjectExpression[110,115]
              properties: Property[111,114] kind="init"
                key: Identifier[111,112] name="a"
                value: Literal[113,114] value=3 raw="3"
          property: Identifier[117,121] name="join"
      arguments[2]: CallExpression[125,153]
        callee: MemberExpression[125,151]
          object: CallExpression[125,146]
            callee: MemberExpression[125,139]
              object: Identifier[125,131] name="Object"
              property: Identifier[132,139] name="entries"
            arguments: ObjectExpression[140,145]
              properties: Property[141,144] kind="init"
                key: Identifier[141,142] name="c"
                value: Literal[143,144] value=4 raw="4"
          property: Identifier[147,151] name="join"
```

## prints {"mode":"beautify"}: code

```
var o = { v: Object.keys };
console.log(o.v({ z: 1 }).join());
console.log(
  Object.keys({ a: 1, b: 2 }).join(),
  Object.values({ a: 3 }).join(),
  Object.entries({ c: 4 }).join()
);
```

## prints {"mode":"minify"}: code

```
var o={v:Object.keys};console.log(o.v({z:1}).join());console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var o={v:Object.keys};console.log(o.v({z:1}).join()),console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"copy"}: code

```
var o={v:Object.keys};console.log(o.v({z:1}).join());console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());
```
