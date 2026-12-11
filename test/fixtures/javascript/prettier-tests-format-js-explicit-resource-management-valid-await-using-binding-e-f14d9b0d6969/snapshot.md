## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] name[29,34] name[35,42]="ab" =[43,44] name[45,46] ;[46,47] }[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,49] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,49]
      body: VariableDeclaration[23,47] kind="await using"
        declarations: VariableDeclarator[35,46]
          id: Identifier[35,42] name="ab"
          init: Identifier[45,46] name="c"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await using ab = c;
}
```

## prints {"mode":"minify"}: code

```
async function f(){await using ab=c}
```

## prints {"mode":"copy"}: code

```
async function f() {
  await using \u0061b = c;
}

```
