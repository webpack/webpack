## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] name[17,18] )[18,19] {[20,21] name[22,27] name[28,29] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31] async
    id: Identifier[15,16] name="x"
    params: Identifier[17,18] name="y"
    body: BlockStatement[20,31]
      body: ExpressionStatement[22,29]
        expression: AwaitExpression[22,29]
          argument: Identifier[28,29] name="y"
```

## prints {"mode":"beautify"}: code

```
async function x(y) {
  await y;
}
```

## prints {"mode":"minify"}: code

```
async function x(y){await y}
```

## prints {"mode":"copy"}: code

```
async function x(y) { await y }
```
