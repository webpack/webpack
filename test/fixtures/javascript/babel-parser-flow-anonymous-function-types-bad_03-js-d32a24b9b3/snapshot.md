## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] name[9,10] )[10,11] :[11,12] ?[13,14] ([14,15] name[15,21] )[21,22] =>[23,25] num[26,29] =>[30,32] num[33,36] ;[36,37] end=38
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:11)
```
