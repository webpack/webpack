## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] {[19,20] ([20,21] {[21,22] }[22,23] )[23,24] .[24,25] name[25,26] ([26,27] )[27,28] ,[28,29] name[29,30] ([30,31] )[31,32] }[32,33] else[33,37] {[37,38] ([38,39] {[39,40] }[40,41] )[41,42] .[42,43] name[43,44] ([44,45] )[45,46] ,[46,47] name[47,48] ([48,49] )[49,50] }[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,52]
      body: IfStatement[14,51]
        test: Identifier[17,18] name="c"
        consequent: BlockStatement[19,33]
          body: ExpressionStatement[20,32]
            expression: SequenceExpression[20,32]
              expressions[0]: CallExpression[20,28]
                callee: MemberExpression[20,26]
                  object: ObjectExpression[21,23]
                  property: Identifier[25,26] name="a"
              expressions[1]: CallExpression[29,32]
                callee: Identifier[29,30] name="h"
        alternate: BlockStatement[37,51]
          body: ExpressionStatement[38,50]
            expression: SequenceExpression[38,50]
              expressions[0]: CallExpression[38,46]
                callee: MemberExpression[38,44]
                  object: ObjectExpression[39,41]
                  property: Identifier[43,44] name="a"
              expressions[1]: CallExpression[47,50]
                callee: Identifier[47,48] name="h"
```

## prints {"mode":"beautify"}: code

```
function f(c) {
  if (c) {
    ({}).a(), h();
  } else {
    ({}).a(), h();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(c){if(c){({}).a(),h()}else{({}).a(),h()}}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(c){({}.a(),h())}
```

## prints {"mode":"copy"}: code

```
function f(c){if(c){({}).a(),h()}else{({}).a(),h()}}
```
