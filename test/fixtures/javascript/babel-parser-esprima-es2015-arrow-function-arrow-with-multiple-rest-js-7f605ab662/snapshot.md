## tokenizes: tokens

```
([0,1] ...[1,4] name[4,5] ,[5,6] ...[7,10] name[10,11] )[11,12] =>[13,15] num[16,17] end=18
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
