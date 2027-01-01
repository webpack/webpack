## tokenizes: tokens

```
try[0,3] {[3,4] class[4,9] name[10,11] extends[12,19] [[20,21] string[21,27|22,26]="1234" .[27,28] name[28,29] ][29,30] [[30,31] num[31,32] ][32,33] {[33,34] }[34,35] }[35,36] catch[36,41] ([41,42] name[42,43] )[43,44] {[44,45] name[45,52] .[52,53] name[53,56] ([56,57] name[57,58] .[58,59] name[59,63] )[63,64] }[64,65] try[65,68] {[68,69] ([69,70] string[70,76|71,75]="1234" .[76,77] name[77,78] )[78,79] ([79,80] )[80,81] }[81,82] catch[82,87] ([87,88] name[88,89] )[89,90] {[90,91] name[91,98] .[98,99] name[99,102] ([102,103] name[103,104] .[104,105] name[105,109] )[109,110] }[110,111] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body[0]: TryStatement[0,65]
    block: BlockStatement[3,36]
      body: ClassDeclaration[4,35]
        id: Identifier[10,11] name="C"
        superClass: MemberExpression[20,33] computed
          object: ArrayExpression[20,30]
            elements: MemberExpression[21,29]
              object: Literal[21,27] value="1234" raw="\"1234\""
              property: Identifier[28,29] name="a"
          property: Literal[31,32] value=0 raw="0"
        body: ClassBody[33,35]
    handler: CatchClause[36,65]
      param: Identifier[42,43] name="e"
      body: BlockStatement[44,65]
        body: ExpressionStatement[45,64]
          expression: CallExpression[45,64]
            callee: MemberExpression[45,56]
              object: Identifier[45,52] name="console"
              property: Identifier[53,56] name="log"
            arguments: MemberExpression[57,63]
              object: Identifier[57,58] name="e"
              property: Identifier[59,63] name="name"
  body[1]: TryStatement[65,111]
    block: BlockStatement[68,82]
      body: ExpressionStatement[69,81]
        expression: CallExpression[69,81]
          callee: MemberExpression[70,78]
            object: Literal[70,76] value="1234" raw="\"1234\""
            property: Identifier[77,78] name="a"
    handler: CatchClause[82,111]
      param: Identifier[88,89] name="e"
      body: BlockStatement[90,111]
        body: ExpressionStatement[91,110]
          expression: CallExpression[91,110]
            callee: MemberExpression[91,102]
              object: Identifier[91,98] name="console"
              property: Identifier[99,102] name="log"
            arguments: MemberExpression[103,109]
              object: Identifier[103,104] name="e"
              property: Identifier[105,109] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  class C extends ["1234".a][0] {}
} catch (e) {
  console.log(e.name);
}
try {
  "1234".a();
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
try{class C extends["1234".a][0]{}}catch(e){console.log(e.name)}try{"1234".a()}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","module":false,"ecma":2022,"mangle":false,"compress":{"defaults":false,"evaluate":true,"unsafe":true,"pure_conversions":false}}: code

```
try{class C extends(void 0){}}catch(e){console.log(e.name)}try{(void 0)()}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
try{class C extends ["1234".a][0]{}}catch(e){console.log(e.name)}try{("1234".a)()}catch(e){console.log(e.name)}

```
