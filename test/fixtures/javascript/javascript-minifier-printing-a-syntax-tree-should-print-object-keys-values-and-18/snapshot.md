## tokenizes: tokens

```
name[0,6] .[6,7] name[7,11] ++/--[11,13] ;[13,14] try[14,17] {[17,18] name[18,25] .[25,26] name[26,29] ([29,30] name[30,36] .[36,37] name[37,41] ([41,42] {[42,43] name[43,44] :[44,45] num[45,46] ,[46,47] name[47,48] :[48,49] num[49,50] }[50,51] )[51,52] .[52,53] name[53,57] ([57,58] )[58,59] ,[59,60] name[61,67] .[67,68] name[68,74] ([74,75] {[75,76] name[76,77] :[77,78] num[78,79] }[79,80] )[80,81] .[81,82] name[82,86] ([86,87] )[87,88] ,[88,89] name[90,96] .[96,97] name[97,104] ([104,105] {[105,106] name[106,107] :[107,108] num[108,109] }[109,110] )[110,111] .[111,112] name[112,116] ([116,117] )[117,118] )[118,119] ;[119,120] }[120,121] catch[121,126] ([126,127] name[127,128] )[128,129] {[129,130] name[130,137] .[137,138] name[138,141] ([141,142] name[142,143] .[143,144] name[144,148] )[148,149] }[149,150] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: UpdateExpression[0,13] operator="++"
      argument: MemberExpression[0,11]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,11] name="keys"
  body[1]: TryStatement[14,150]
    block: BlockStatement[17,121]
      body: ExpressionStatement[18,120]
        expression: CallExpression[18,119]
          callee: MemberExpression[18,29]
            object: Identifier[18,25] name="console"
            property: Identifier[26,29] name="log"
          arguments[0]: CallExpression[30,59]
            callee: MemberExpression[30,57]
              object: CallExpression[30,52]
                callee: MemberExpression[30,41]
                  object: Identifier[30,36] name="Object"
                  property: Identifier[37,41] name="keys"
                arguments: ObjectExpression[42,51]
                  properties[0]: Property[43,46] kind="init"
                    key: Identifier[43,44] name="a"
                    value: Literal[45,46] value=1 raw="1"
                  properties[1]: Property[47,50] kind="init"
                    key: Identifier[47,48] name="b"
                    value: Literal[49,50] value=2 raw="2"
              property: Identifier[53,57] name="join"
          arguments[1]: CallExpression[61,88]
            callee: MemberExpression[61,86]
              object: CallExpression[61,81]
                callee: MemberExpression[61,74]
                  object: Identifier[61,67] name="Object"
                  property: Identifier[68,74] name="values"
                arguments: ObjectExpression[75,80]
                  properties: Property[76,79] kind="init"
                    key: Identifier[76,77] name="a"
                    value: Literal[78,79] value=3 raw="3"
              property: Identifier[82,86] name="join"
          arguments[2]: CallExpression[90,118]
            callee: MemberExpression[90,116]
              object: CallExpression[90,111]
                callee: MemberExpression[90,104]
                  object: Identifier[90,96] name="Object"
                  property: Identifier[97,104] name="entries"
                arguments: ObjectExpression[105,110]
                  properties: Property[106,109] kind="init"
                    key: Identifier[106,107] name="c"
                    value: Literal[108,109] value=4 raw="4"
              property: Identifier[112,116] name="join"
    handler: CatchClause[121,150]
      param: Identifier[127,128] name="e"
      body: BlockStatement[129,150]
        body: ExpressionStatement[130,149]
          expression: CallExpression[130,149]
            callee: MemberExpression[130,141]
              object: Identifier[130,137] name="console"
              property: Identifier[138,141] name="log"
            arguments: MemberExpression[142,148]
              object: Identifier[142,143] name="e"
              property: Identifier[144,148] name="name"
```

## prints {"mode":"beautify"}: code

```
Object.keys++;
try {
  console.log(
    Object.keys({ a: 1, b: 2 }).join(),
    Object.values({ a: 3 }).join(),
    Object.entries({ c: 4 }).join()
  );
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
Object.keys++;try{console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join())}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
Object.keys++;try{console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join())}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
Object.keys++;try{console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());}catch(e){console.log(e.name)}
```
