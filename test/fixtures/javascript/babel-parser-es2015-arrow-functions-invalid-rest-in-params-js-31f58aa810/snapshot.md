## tokenizes: tokens

```
([0,1] name[6,11] ,[11,12] ...[17,20] name[20,26] ,[26,27] name[32,37] )[38,39] =>[40,42] {[43,44] }[44,45] ;[45,46] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[26,27]:rest-trailing-comma error[26,27]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (3:13)
```
