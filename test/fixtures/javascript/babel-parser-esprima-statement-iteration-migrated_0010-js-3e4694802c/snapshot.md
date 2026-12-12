## tokenizes: tokens

```
for[0,3] ([3,4] name[4,5] =[6,7] num[8,9] ;[9,10] ;[10,11] )[11,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ForStatement[0,13]
    init: AssignmentExpression[4,9] operator="="
      left: Identifier[4,5] name="x"
      right: Literal[8,9] value=0 raw="0"
    body: EmptyStatement[12,13]
```

## prints {"mode":"beautify"}: code

```
for (x = 0; ;) ;
```

## prints {"mode":"minify"}: code

```
for(x=0;;);
```

## prints {"mode":"copy"}: code

```
for(x = 0;;);

```
