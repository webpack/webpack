## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] name[29,34] name[35,36] name[39,41] }[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,43] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,43]
      body[0]: VariableDeclaration[23,36] kind="await using"
        declarations: VariableDeclarator[35,36]
          id: Identifier[35,36] name="x"
      body[1]: ExpressionStatement[39,41]
        expression: Identifier[39,41] name="of"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await using x;
  of;
}
```

## prints {"mode":"minify"}: code

```
async function f(){await using x;of}
```

## prints {"mode":"copy"}: code

```
async function f() {
  await using x
  of
}

```
