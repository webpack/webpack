## tokenizes: tokens

```
for[0,3] ([3,4] var[4,7] name[8,9] =[10,11] num[12,13] ,[13,14] name[15,16] =[17,18] num[19,20] ;[20,21] ;[21,22] )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ForStatement[0,24]
    init: VariableDeclaration[4,20] kind="var"
      declarations[0]: VariableDeclarator[8,13]
        id: Identifier[8,9] name="x"
        init: Literal[12,13] value=0 raw="0"
      declarations[1]: VariableDeclarator[15,20]
        id: Identifier[15,16] name="y"
        init: Literal[19,20] value=1 raw="1"
    body: EmptyStatement[23,24]
```

## prints {"mode":"beautify"}: code

```
for (var x = 0, y = 1; ;) ;
```

## prints {"mode":"minify"}: code

```
for(var x=0,y=1;;);
```

## prints {"mode":"copy"}: code

```
for(var x = 0, y = 1;;);

```
