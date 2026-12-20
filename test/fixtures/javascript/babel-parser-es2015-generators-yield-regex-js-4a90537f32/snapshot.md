## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[16,21] *[21,22] regexp[23,26|24,25]=/z/ }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,28] generator
    id: Identifier[10,11] name="x"
    body: BlockStatement[14,28]
      body: ExpressionStatement[16,26]
        expression: YieldExpression[16,26] delegate
          argument: Literal[23,26] raw="/z/"
```

## prints {"mode":"beautify"}: code

```
function* x() {
  yield* /z/;
}
```

## prints {"mode":"minify"}: code

```
function*x(){yield*/z/}
```

## prints {"mode":"copy"}: code

```
function* x() { yield* /z/ }

```
