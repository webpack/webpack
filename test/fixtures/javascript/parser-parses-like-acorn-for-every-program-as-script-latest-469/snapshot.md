## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] name[27,32] name[33,34] =[35,36] name[37,38] ;[38,39] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,41]
      body: VariableDeclaration[21,39] kind="await using"
        declarations: VariableDeclarator[33,38]
          id: Identifier[33,34] name="x"
          init: Identifier[37,38] name="a"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await using x = a;
}
```

## prints {"mode":"minify"}: code

```
async function f(){await using x=a}
```

## prints {"mode":"copy"}: code

```
async function f() { await using x = a; }
```
