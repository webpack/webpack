## tokenizes: tokens

```
for[0,3] ([4,5] [[5,6] name[6,7] .[7,8] name[8,9] ,[9,10] name[11,12] ][12,13] name[14,16] name[17,18] )[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ForOfStatement[0,20]
    left: ArrayPattern[5,13]
      elements[0]: MemberExpression[6,9]
        object: Identifier[6,7] name="a"
        property: Identifier[8,9] name="b"
      elements[1]: Identifier[11,12] name="c"
    right: Identifier[17,18] name="d"
    body: EmptyStatement[19,20]
```

## prints {"mode":"beautify"}: code

```
for ([a.b, c] of d) ;
```

## prints {"mode":"minify"}: code

```
for([a.b,c]of d);
```

## prints {"mode":"copy"}: code

```
for ([a.b, c] of d);
```
