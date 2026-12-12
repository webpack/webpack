## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] name[11,13] name[14,15] )[15,16] ;[16,17] for[18,21] ([22,23] var[23,26] [[27,28] name[28,29] ][29,30] in[31,33] name[34,35] )[35,36] ;[36,37] class[38,43] name[44,45] {[46,47] name[48,49] ;[49,50] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body[0]: ForOfStatement[0,17]
    left: VariableDeclaration[5,10] kind="var"
      declarations: VariableDeclarator[9,10]
        id: Identifier[9,10] name="a"
    right: Identifier[14,15] name="b"
    body: EmptyStatement[16,17]
  body[1]: ForInStatement[18,37]
    left: VariableDeclaration[23,30] kind="var"
      declarations: VariableDeclarator[27,30]
        id: ArrayPattern[27,30]
          elements: Identifier[28,29] name="c"
    right: Identifier[34,35] name="d"
    body: EmptyStatement[36,37]
  body[2]: ClassDeclaration[38,52]
    id: Identifier[44,45] name="E"
    body: ClassBody[46,52]
      body: PropertyDefinition[48,50]
        key: Identifier[48,49] name="f"
```

## prints {"mode":"beautify"}: code

```
for (var a of b) ;
for (var [c] in d) ;
class E {
  f;
}
```

## prints {"mode":"minify"}: code

```
for(var a of b);for(var[c]in d);class E{f}
```

## prints {"mode":"copy"}: code

```
for (var a of b); for (var [c] in d); class E { f; }
```
