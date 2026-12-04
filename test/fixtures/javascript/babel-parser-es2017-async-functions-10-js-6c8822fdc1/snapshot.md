## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,13] ([14,15] name[15,16] )[16,17] =>[18,20] name[21,22] +/-[23,24] num[25,26] ;[26,27] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,20]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:4)
```
