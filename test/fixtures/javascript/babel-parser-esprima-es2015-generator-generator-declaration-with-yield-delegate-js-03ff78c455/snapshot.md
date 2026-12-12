## tokenizes: tokens

```
function[0,8] *[9,10] name[10,13] ([13,14] )[14,15] {[16,17] name[18,23] *[23,24] num[25,26] ;[26,27] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,29] generator
    id: Identifier[10,13] name="foo"
    body: BlockStatement[16,29]
      body: ExpressionStatement[18,27]
        expression: YieldExpression[18,26] delegate
          argument: Literal[25,26] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function* foo() {
  yield* 3;
}
```

## prints {"mode":"minify"}: code

```
function*foo(){yield*3}
```

## prints {"mode":"copy"}: code

```
function *foo() { yield* 3; }

```
