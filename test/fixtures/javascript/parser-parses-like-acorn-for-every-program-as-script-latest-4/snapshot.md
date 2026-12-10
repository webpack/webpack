## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] [[9,10] name[10,11] ,[11,12] name[13,14] ][14,15] name[16,18] name[19,22] )[22,23] {[24,25] }[25,26] for[27,30] ([31,32] const[32,37] name[38,39] in[40,42] name[43,46] )[46,47] {[48,49] }[49,50] for[51,54] ([55,56] ;[56,57] ;[57,58] )[58,59] break[60,65] ;[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ForOfStatement[0,26]
    left: VariableDeclaration[5,15] kind="let"
      declarations: VariableDeclarator[9,15]
        id: ArrayPattern[9,15]
          elements[0]: Identifier[10,11] name="k"
          elements[1]: Identifier[13,14] name="v"
    right: Identifier[19,22] name="map"
    body: BlockStatement[24,26]
  body[1]: ForInStatement[27,50]
    left: VariableDeclaration[32,39] kind="const"
      declarations: VariableDeclarator[38,39]
        id: Identifier[38,39] name="k"
    right: Identifier[43,46] name="obj"
    body: BlockStatement[48,50]
  body[2]: ForStatement[51,66]
    body: BreakStatement[60,66]
```

## prints {"mode":"beautify"}: code

```
for (let [k, v] of map) {}
for (const k in obj) {}
for (;;) break;
```

## prints {"mode":"minify"}: code

```
for(let[k,v]of map){}for(const k in obj){}for(;;)break;
```
