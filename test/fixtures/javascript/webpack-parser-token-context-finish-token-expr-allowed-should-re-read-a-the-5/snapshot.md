## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] /[27,28] name[28,29] /[29,30] name[30,31] ;[31,32] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,34]
      body: ExpressionStatement[21,32]
        expression: AwaitExpression[21,31]
          argument: Literal[27,31] raw="/a/g"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await /a/g;
}
```

## prints {"mode":"minify"}: code

```
async function f(){await/a/g}
```

## prints {"mode":"copy"}: code

```
async function f() { await /a/g; }
```
