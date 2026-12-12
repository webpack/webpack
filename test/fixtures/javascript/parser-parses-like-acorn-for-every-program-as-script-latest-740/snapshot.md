## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] /[27,28] name[28,29] /[29,30] ;[30,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,33]
      body: ExpressionStatement[21,31]
        expression: AwaitExpression[21,30]
          argument: Literal[27,30] raw="/x/"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await /x/;
}
```

## prints {"mode":"minify"}: code

```
async function f(){await/x/}
```

## prints {"mode":"copy"}: code

```
async function f() { await /x/; }
```
