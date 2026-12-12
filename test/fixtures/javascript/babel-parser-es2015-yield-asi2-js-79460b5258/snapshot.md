## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] name[16,21] {[22,23] }[23,24] regexp[24,28|25,26|27,28]=/1/g }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,30] generator
    id: Identifier[10,11] name="f"
    body: BlockStatement[14,30]
      body[0]: ExpressionStatement[16,21]
        expression: YieldExpression[16,21]
      body[1]: BlockStatement[22,24]
      body[2]: ExpressionStatement[24,28]
        expression: Literal[24,28] raw="/1/g"
```

## prints {"mode":"beautify"}: code

```
function* f() {
  yield;
  {}
  /1/g;
}
```

## prints {"mode":"minify"}: code

```
function*f(){yield;{}/1/g}
```

## prints {"mode":"copy"}: code

```
function *f() { yield
{}/1/g
}

```
