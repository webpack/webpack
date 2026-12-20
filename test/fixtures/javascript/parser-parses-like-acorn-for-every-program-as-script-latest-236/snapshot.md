## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] =[11,12] num[13,14] ,[14,15] name[16,17] ;[17,18] ;[19,20] )[21,22] break[23,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ForStatement[0,29]
    init: VariableDeclaration[5,17] kind="let"
      declarations[0]: VariableDeclarator[9,14]
        id: Identifier[9,10] name="a"
        init: Literal[13,14] value=1 raw="1"
      declarations[1]: VariableDeclarator[16,17]
        id: Identifier[16,17] name="b"
    body: BreakStatement[23,29]
```

## prints {"mode":"beautify"}: code

```
for (let a = 1, b; ;) break;
```

## prints {"mode":"minify"}: code

```
for(let a=1,b;;)break;
```

## prints {"mode":"copy"}: code

```
for (let a = 1, b; ; ) break;
```
