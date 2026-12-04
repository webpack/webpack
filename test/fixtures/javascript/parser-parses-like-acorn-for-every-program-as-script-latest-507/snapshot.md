## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] ...[4,7] name[7,8] ,[8,9] name[10,11] )[11,12] =>[13,15] num[16,17] ;[17,18] end=18
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[8,9]:rest-trailing-comma error[8,9]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:8)
```
