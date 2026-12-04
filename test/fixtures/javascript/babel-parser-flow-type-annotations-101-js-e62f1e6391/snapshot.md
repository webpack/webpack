## tokenizes: tokens

```
([0,1] ...[2,5] name[5,10] :[10,11] name[12,20] )[21,22] :[23,24] ?[25,26] name[26,36] =>[37,39] ([40,41] num[42,43] )[44,45] ;[45,46] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
