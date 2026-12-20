## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] name[16,21] *[22,23] name[23,28] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,30] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,30]
      body: ExpressionStatement[16,28]
        expression: YieldExpression[16,28] delegate
          argument: YieldExpression[23,28]
```

## prints {"mode":"beautify"}: code

```
function* g() {
  yield* yield;
}
```

## prints {"mode":"minify"}: code

```
function*g(){yield*yield}
```

## prints {"mode":"copy"}: code

```
function *g() { yield *yield }

```
