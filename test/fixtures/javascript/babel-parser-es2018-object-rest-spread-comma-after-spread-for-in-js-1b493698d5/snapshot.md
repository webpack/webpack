## tokenizes: tokens

```
for[0,3] ([4,5] {[5,6] ...[6,9] name[9,10] ,[10,11] }[11,12] in[13,15] [[16,17] ][17,18] )[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ForInStatement[0,20]
    left: ObjectPattern[5,12]
      properties: RestElement[6,10]
        argument: Identifier[9,10] name="a"
    right: ArrayExpression[16,18]
    body: EmptyStatement[19,20]
```

## parses: errors

```
warning[10,11]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:10)
```
