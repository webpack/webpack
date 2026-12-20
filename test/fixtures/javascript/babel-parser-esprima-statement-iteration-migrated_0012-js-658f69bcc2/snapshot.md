## tokenizes: tokens

```
for[0,3] ([3,4] name[4,7] name[8,9] =[10,11] num[12,13] ;[13,14] ;[14,15] )[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ForStatement[0,17]
    init: VariableDeclaration[4,13] kind="let"
      declarations: VariableDeclarator[8,13]
        id: Identifier[8,9] name="x"
        init: Literal[12,13] value=0 raw="0"
    body: EmptyStatement[16,17]
```

## prints {"mode":"beautify"}: code

```
for (let x = 0; ;) ;
```

## prints {"mode":"minify"}: code

```
for(let x=0;;);
```

## prints {"mode":"copy"}: code

```
for(let x = 0;;);

```
