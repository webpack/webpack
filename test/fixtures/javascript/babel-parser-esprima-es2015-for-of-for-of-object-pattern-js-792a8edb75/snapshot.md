## tokenizes: tokens

```
for[0,3] ([4,5] {[5,6] name[6,7] ,[7,8] name[9,10] }[10,11] name[12,14] name[15,16] )[16,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ForOfStatement[0,18]
    left: ObjectPattern[5,11]
      properties[0]: Property[6,7] shorthand kind="init"
        key: Identifier[6,7] name="x"
        value: Identifier[6,7] name="x"
      properties[1]: Property[9,10] shorthand kind="init"
        key: Identifier[9,10] name="y"
        value: Identifier[9,10] name="y"
    right: Identifier[15,16] name="z"
    body: EmptyStatement[17,18]
```

## prints {"mode":"beautify"}: code

```
for ({ x, y } of z) ;
```

## prints {"mode":"minify"}: code

```
for({x,y}of z);
```

## prints {"mode":"copy"}: code

```
for ({x, y} of z);

```
