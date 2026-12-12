## tokenizes: tokens

```
for[0,3] ([4,5] const[5,10] {[11,12] name[12,13] ,[13,14] name[15,16] }[16,17] name[18,20] name[21,22] )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ForOfStatement[0,24]
    left: VariableDeclaration[5,17] kind="const"
      declarations: VariableDeclarator[11,17]
        id: ObjectPattern[11,17]
          properties[0]: Property[12,13] shorthand kind="init"
            key: Identifier[12,13] name="x"
            value: Identifier[12,13] name="x"
          properties[1]: Property[15,16] shorthand kind="init"
            key: Identifier[15,16] name="y"
            value: Identifier[15,16] name="y"
    right: Identifier[21,22] name="z"
    body: EmptyStatement[23,24]
```

## prints {"mode":"beautify"}: code

```
for (const { x, y } of z) ;
```

## prints {"mode":"minify"}: code

```
for(const{x,y}of z);
```

## prints {"mode":"copy"}: code

```
for (const {x, y} of z);

```
