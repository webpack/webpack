## tokenizes: tokens

```
([0,1] ...[1,4] name[4,5] ,[5,6] name[7,8] )[8,9] =>[10,12] num[13,14] ;[14,15] end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[5,6]:rest-trailing-comma error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:5)
```
