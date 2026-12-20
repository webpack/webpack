## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] name[29,34] name[35,37] =[38,39] name[40,43] ([43,44] )[44,45] ;[45,46] }[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,48] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,48]
      body: VariableDeclaration[23,46] kind="await using"
        declarations: VariableDeclarator[35,45]
          id: Identifier[35,37] name="𠮷"
          init: CallExpression[40,45]
            callee: Identifier[40,43] name="foo"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await using 𠮷 = foo();
}
```

## prints {"mode":"minify"}: code

```
async function f(){await using 𠮷=foo()}
```

## prints {"mode":"copy"}: code

```
async function f() {
  await using 𠮷 = foo();
}

```
