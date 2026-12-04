## tokenizes: tokens

```
%[0,1] %[1,2] name[2,10] %[10,11] %[11,12] ([12,13] num[13,14] ,[14,15] %[16,17] %[17,18] name[18,23] %[23,24] %[24,25] )[25,26] ;[26,27] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
