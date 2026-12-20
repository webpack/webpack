## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] name[29,34] in[35,37] name[38,41] ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,44] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,44]
      body: ExpressionStatement[23,42]
        expression: BinaryExpression[23,41] operator="in"
          left: AwaitExpression[23,34]
            argument: Identifier[29,34] name="using"
          right: Identifier[38,41] name="foo"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await using in foo;
}
```

## prints {"mode":"minify"}: code

```
async function f(){await using in foo}
```

## prints {"mode":"copy"}: code

```
async function f() {
  await using in foo;
}

```
