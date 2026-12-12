## tokenizes: tokens

```
try[0,3] {[3,4] new[4,7] name[8,14] ([14,15] string[15,18|16,17]="a" ,[18,19] num[20,21] )[21,22] }[22,23] catch[23,28] ([28,29] name[29,30] )[30,31] {[31,32] name[32,39] .[39,40] name[40,43] ([43,44] name[44,45] .[45,46] name[46,50] )[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: TryStatement[0,52]
    block: BlockStatement[3,23]
      body: ExpressionStatement[4,22]
        expression: NewExpression[4,22]
          callee: Identifier[8,14] name="RegExp"
          arguments[0]: Literal[15,18] value="a" raw="'a'"
          arguments[1]: Literal[20,21] value=5 raw="5"
    handler: CatchClause[23,52]
      param: Identifier[29,30] name="e"
      body: BlockStatement[31,52]
        body: ExpressionStatement[32,51]
          expression: CallExpression[32,51]
            callee: MemberExpression[32,43]
              object: Identifier[32,39] name="console"
              property: Identifier[40,43] name="log"
            arguments: MemberExpression[44,50]
              object: Identifier[44,45] name="e"
              property: Identifier[46,50] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  new RegExp("a", 5);
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
try{new RegExp("a",5)}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
try{RegExp("a",5)}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
try{new RegExp('a', 5)}catch(e){console.log(e.name)}
```
