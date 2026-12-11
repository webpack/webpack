## tokenizes: tokens

```
for[0,3] ([4,5] const[5,10] name[11,12] name[13,15] name[16,17] )[17,18] {[19,20] name[21,24] name[25,26] ;[26,27] var[28,31] name[32,33] ;[33,34] }[35,36] name[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ForOfStatement[0,36]
    left: VariableDeclaration[5,12] kind="const"
      declarations: VariableDeclarator[11,12]
        id: Identifier[11,12] name="i"
    right: Identifier[16,17] name="x"
    body: BlockStatement[19,36]
      body[0]: VariableDeclaration[21,27] kind="let"
        declarations: VariableDeclarator[25,26]
          id: Identifier[25,26] name="k"
      body[1]: VariableDeclaration[28,34] kind="var"
        declarations: VariableDeclarator[32,33]
          id: Identifier[32,33] name="j"
  body[1]: ExpressionStatement[37,39]
    expression: Identifier[37,38] name="j"
```

## prints {"mode":"beautify"}: code

```
for (const i of x) {
  let k;
  var j;
}
j;
```

## prints {"mode":"minify"}: code

```
for(const i of x){let k;var j}j;
```

## prints {"mode":"copy"}: code

```
for (const i of x) { let k; var j; } j;
```
