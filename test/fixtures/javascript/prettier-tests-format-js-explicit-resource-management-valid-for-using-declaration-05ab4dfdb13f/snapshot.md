## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[23,26] ([27,28] name[28,33] name[34,39] name[40,45] =[46,47] name[48,54] ([54,55] )[55,56] ;[56,57] ;[57,58] )[58,59] ;[59,60] }[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,62] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,62]
      body: ForStatement[23,60]
        init: VariableDeclaration[28,56] kind="await using"
          declarations: VariableDeclarator[40,56]
            id: Identifier[40,45] name="basic"
            init: CallExpression[48,56]
              callee: Identifier[48,54] name="reader"
        body: EmptyStatement[59,60]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  for (await using basic = reader(); ;) ;
}
```

## prints {"mode":"minify"}: code

```
async function f(){for(await using basic=reader();;);}
```

## prints {"mode":"copy"}: code

```
async function f() {
  for (await using basic = reader();;);
}

```
