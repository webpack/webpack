## tokenizes: tokens

```
for[0,3] ([4,5] const[5,10] [[11,12] name[12,13] ,[13,14] name[15,16] ][16,17] name[18,20] name[21,22] )[22,23] name[24,29] :[29,30] for[31,34] ([35,36] name[36,37] in[38,40] name[41,42] )[42,43] continue[44,52] name[53,58] ;[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: ForOfStatement[0,59]
    left: VariableDeclaration[5,17] kind="const"
      declarations: VariableDeclarator[11,17]
        id: ArrayPattern[11,17]
          elements[0]: Identifier[12,13] name="k"
          elements[1]: Identifier[15,16] name="v"
    right: Identifier[21,22] name="m"
    body: LabeledStatement[24,59]
      label: Identifier[24,29] name="label"
      body: ForInStatement[31,59]
        left: Identifier[36,37] name="x"
        right: Identifier[41,42] name="y"
        body: ContinueStatement[44,59]
          label: Identifier[53,58] name="label"
```

## prints {"mode":"beautify"}: code

```
for (const [k, v] of m) label: for (x in y) continue label;
```

## prints {"mode":"minify"}: code

```
for(const[k,v]of m)label:for(x in y)continue label;
```
