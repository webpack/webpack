## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] num[27,28] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,30] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,30]
      body: ExpressionStatement[21,28]
        expression: AwaitExpression[21,28]
          argument: Literal[27,28] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await 1;
}
```

## prints {"mode":"minify"}: code

```
async function f(){await 1}
```

## prints {"mode":"copy"}: code

```
async function f() { await
1 }
```
