## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] {[21,22] name[23,28] name[29,34] name[35,36] =[37,38] name[39,40] ;[40,41] }[42,43] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,45]
      body: BlockStatement[21,43]
        body: VariableDeclaration[23,41] kind="await using"
          declarations: VariableDeclarator[35,40]
            id: Identifier[35,36] name="c"
            init: Identifier[39,40] name="d"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  {
    await using c = d;
  }
}
```

## prints {"mode":"minify"}: code

```
async function f(){{await using c=d}}
```

## prints {"mode":"copy"}: code

```
async function f() { { await using c = d; } }
```
