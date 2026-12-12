## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] name[29,34] instanceof[35,45] name[46,49] ;[49,50] }[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: FunctionDeclaration[0,52] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,52]
      body: ExpressionStatement[23,50]
        expression: BinaryExpression[23,49] operator="instanceof"
          left: AwaitExpression[23,34]
            argument: Identifier[29,34] name="using"
          right: Identifier[46,49] name="foo"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await using instanceof foo;
}
```

## prints {"mode":"minify"}: code

```
async function f(){await using instanceof foo}
```

## prints {"mode":"copy"}: code

```
async function f() {
  await using instanceof foo;
}

```
