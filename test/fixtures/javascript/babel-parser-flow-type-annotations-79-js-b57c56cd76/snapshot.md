## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,13] ?[14,15] ([16,17] name[17,20] )[20,21] :[22,23] name[24,30] =>[31,33] {[34,35] }[35,36] :[37,38] name[39,42] ;[42,43] end=44
```

## parses: tree

```
undefined
```

## parses: errors

```
error[37,38]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:37)
```
