## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] {[19,20] name[20,21] ([21,22] )[22,23] ,[23,24] name[24,25] ([25,26] )[26,27] }[27,28] else[28,32] {[32,33] name[33,34] ([34,35] )[35,36] ,[36,37] name[37,38] ([38,39] )[39,40] }[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,42]
      body: IfStatement[14,41]
        test: Identifier[17,18] name="c"
        consequent: BlockStatement[19,28]
          body: ExpressionStatement[20,27]
            expression: SequenceExpression[20,27]
              expressions[0]: CallExpression[20,23]
                callee: Identifier[20,21] name="g"
              expressions[1]: CallExpression[24,27]
                callee: Identifier[24,25] name="h"
        alternate: BlockStatement[32,41]
          body: ExpressionStatement[33,40]
            expression: SequenceExpression[33,40]
              expressions[0]: CallExpression[33,36]
                callee: Identifier[33,34] name="g"
              expressions[1]: CallExpression[37,40]
                callee: Identifier[37,38] name="h"
```

## prints {"mode":"beautify"}: code

```
function f(c) {
  if (c) {
    g(), h();
  } else {
    g(), h();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(c){if(c){g(),h()}else{g(),h()}}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(c){g(),h()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"source":"a.js"}: code

```
function f(c){g(),h()}
```

## prints {"mode":"copy"}: code

```
function f(c){if(c){g(),h()}else{g(),h()}}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(c){g(),h()}
```
