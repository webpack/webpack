## tokenizes: tokens

```
num[0,1] ?[2,3] name[4,5] =>[6,8] ([9,10] ...[10,13] name[13,17] )[17,18] :[19,20] name[21,22] =>[23,25] num[26,27] :[28,29] name[30,31] =>[32,34] num[35,36] ;[36,37] end=38
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
