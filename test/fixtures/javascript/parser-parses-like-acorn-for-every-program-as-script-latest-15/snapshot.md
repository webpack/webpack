## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[16,21] ;[21,22] name[23,28] num[29,30] ;[30,31] name[32,37] *[37,38] name[39,40] ([40,41] )[41,42] ;[42,43] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,45]
      body[0]: ExpressionStatement[16,22]
        expression: YieldExpression[16,21]
      body[1]: ExpressionStatement[23,31]
        expression: YieldExpression[23,30]
          argument: Literal[29,30] value=1 raw="1"
      body[2]: ExpressionStatement[32,43]
        expression: YieldExpression[32,42] delegate
          argument: CallExpression[39,42]
            callee: Identifier[39,40] name="h"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  yield;
  yield 1;
  yield* h();
}
```

## prints {"mode":"minify"}: code

```
function*g(){yield;yield 1;yield*h()}
```

## prints {"mode":"copy"}: code

```
function* g() { yield; yield 1; yield* h(); }
```
