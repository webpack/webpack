## tokenizes: tokens

```
for[0,3] ([3,4] name[4,5] ,[5,6] name[6,7] ,[7,8] name[8,9] ;[9,10] ;[10,11] )[11,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ForStatement[0,13]
    init: SequenceExpression[4,9]
      expressions[0]: Identifier[4,5] name="a"
      expressions[1]: Identifier[6,7] name="b"
      expressions[2]: Identifier[8,9] name="c"
    body: EmptyStatement[12,13]
```

## prints {"mode":"beautify"}: code

```
for (a, b, c; ;) ;
```

## prints {"mode":"minify"}: code

```
for(a,b,c;;);
```

## prints {"mode":"copy"}: code

```
for(a,b,c;;);

```
