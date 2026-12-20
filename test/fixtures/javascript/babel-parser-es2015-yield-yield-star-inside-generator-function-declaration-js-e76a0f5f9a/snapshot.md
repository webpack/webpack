## tokenizes: tokens

```
function[0,8] *[8,9] name[10,14] ([15,16] )[16,17] {[18,19] name[20,25] *[26,27] name[27,28] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,30] generator
    id: Identifier[10,14] name="test"
    body: BlockStatement[18,30]
      body: ExpressionStatement[20,28]
        expression: YieldExpression[20,28] delegate
          argument: Identifier[27,28] name="v"
```

## prints {"mode":"beautify"}: code

```
function* test() {
  yield* v;
}
```

## prints {"mode":"minify"}: code

```
function*test(){yield*v}
```

## prints {"mode":"copy"}: code

```
function* test () { yield *v }
```
