## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] )[5,6] ;[6,7] name[8,9] =[10,11] ([12,13] name[13,14] ,[14,15] )[15,16] ;[16,17] name[18,19] =[20,21] ([22,23] ...[23,26] name[26,27] )[27,28] ;[28,29] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
