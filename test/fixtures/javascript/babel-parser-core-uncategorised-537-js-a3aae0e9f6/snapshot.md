## tokenizes: tokens

```
for[0,3] ([3,4] const[4,9] name[10,11] =[12,13] num[14,15] ;[15,16] ;[16,17] )[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ForStatement[0,19]
    init: VariableDeclaration[4,15] kind="const"
      declarations: VariableDeclarator[10,15]
        id: Identifier[10,11] name="x"
        init: Literal[14,15] value=0 raw="0"
    body: EmptyStatement[18,19]
```

## prints {"mode":"beautify"}: code

```
for (const x = 0; ;) ;
```

## prints {"mode":"minify"}: code

```
for(const x=0;;);
```

## prints {"mode":"copy"}: code

```
for(const x = 0;;);
```
