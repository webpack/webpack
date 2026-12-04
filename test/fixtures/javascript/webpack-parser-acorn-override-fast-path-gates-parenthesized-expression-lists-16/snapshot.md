## tokenizes: tokens

```
([0,1] ...[1,4] name[4,10] ,[10,11] )[11,12] =>[13,15] name[16,22] ;[22,23] end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[10,11]:rest-trailing-comma error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:10)
```
