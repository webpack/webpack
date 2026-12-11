## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[16,21] name[22,23] ;[23,24] name[25,30] *[30,31] name[32,33] ;[33,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,36]
      body[0]: ExpressionStatement[16,24]
        expression: YieldExpression[16,23]
          argument: Identifier[22,23] name="a"
      body[1]: ExpressionStatement[25,34]
        expression: YieldExpression[25,33] delegate
          argument: Identifier[32,33] name="b"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  yield a;
  yield* b;
}
```

## prints {"mode":"minify"}: code

```
function*g(){yield a;yield*b}
```

## prints {"mode":"copy"}: code

```
function* g() { yield a; yield* b; }
```
