## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] name[29,34] name[35,40] =[41,42] name[43,52] ([52,53] )[53,54] ;[54,55] }[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,57] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,57]
      body: VariableDeclaration[23,55] kind="await using"
        declarations: VariableDeclarator[35,54]
          id: Identifier[35,40] name="basic"
          init: CallExpression[43,54]
            callee: Identifier[43,52] name="getReader"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await using basic = getReader();
}
```

## prints {"mode":"minify"}: code

```
async function f(){await using basic=getReader()}
```

## prints {"mode":"copy"}: code

```
async function f() {
  await using basic = getReader();
}

```
