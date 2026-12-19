## tokenizes: tokens

```
try[0,3] {[3,4] ([4,5] num[5,9] )[9,10] .[10,11] name[11,18] ([18,19] +/-[19,20] num[20,21] )[21,22] ;[22,23] name[23,30] .[30,31] name[31,34] ([34,35] string[35,46|36,45]="kept-dead" )[46,47] }[47,48] catch[48,53] ([53,54] name[54,55] )[55,56] {[56,57] name[57,64] .[64,65] name[65,68] ([68,69] name[69,70] .[70,71] name[71,75] )[75,76] }[76,77] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: TryStatement[0,77]
    block: BlockStatement[3,48]
      body[0]: ExpressionStatement[4,23]
        expression: CallExpression[4,22]
          callee: MemberExpression[4,18]
            object: Literal[5,9] value=1.23 raw="1.23"
            property: Identifier[11,18] name="toFixed"
          arguments: UnaryExpression[19,21] prefix operator="-"
            argument: Literal[20,21] value=1 raw="1"
      body[1]: ExpressionStatement[23,47]
        expression: CallExpression[23,47]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments: Literal[35,46] value="kept-dead" raw="\"kept-dead\""
    handler: CatchClause[48,77]
      param: Identifier[54,55] name="e"
      body: BlockStatement[56,77]
        body: ExpressionStatement[57,76]
          expression: CallExpression[57,76]
            callee: MemberExpression[57,68]
              object: Identifier[57,64] name="console"
              property: Identifier[65,68] name="log"
            arguments: MemberExpression[69,75]
              object: Identifier[69,70] name="e"
              property: Identifier[71,75] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  1.23.toFixed(-1);
  console.log("kept-dead");
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
try{1.23.toFixed(-1);console.log("kept-dead")}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false}: code

```
try{1.23.toFixed(-1),console.log("kept-dead")}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
try{(1.23).toFixed(-1);console.log("kept-dead")}catch(e){console.log(e.name)}

```
