## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[16,21] regexp[22,27|23,25|26,27]=/re/g ;[27,28] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,30] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,30]
      body: ExpressionStatement[16,28]
        expression: YieldExpression[16,27]
          argument: Literal[22,27] raw="/re/g"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  yield /re/g;
}
```

## prints {"mode":"minify"}: code

```
function*g(){yield/re/g}
```

## prints {"mode":"copy"}: code

```
function* g() { yield /re/g; }
```
