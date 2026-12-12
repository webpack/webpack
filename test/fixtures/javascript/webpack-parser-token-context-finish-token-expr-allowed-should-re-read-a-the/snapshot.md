## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] _=[27,29] name[29,30] /[30,31] name[31,32] ;[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,35]
      body: ExpressionStatement[21,33]
        expression: AwaitExpression[21,32]
          argument: Literal[27,32] raw="/=a/g"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await /=a/g;
}
```

## prints {"mode":"minify"}: code

```
async function f(){await/=a/g}
```

## prints {"mode":"copy"}: code

```
async function f() { await /=a/g; }
```
