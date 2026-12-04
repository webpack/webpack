## tokenizes: tokens

```
([0,1] ([1,2] name[2,5] )[5,6] =>[7,9] name[10,13] +/-[14,15] num[16,17] :[17,18] ([19,20] name[20,23] :[23,24] name[25,31] )[31,32] =>[33,35] name[36,42] )[42,43] end=43
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:17)
```
