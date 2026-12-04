## tokenizes: tokens

```
name[0,3] [[4,5] ...[5,8] name[8,9] ,[9,10] name[11,12] ][12,13] =[14,15] name[16,17] ;[17,18] end=18
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[9,10]:rest-trailing-comma error[9,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:9)
```
