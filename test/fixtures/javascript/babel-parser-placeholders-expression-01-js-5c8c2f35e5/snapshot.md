## tokenizes: tokens

```
%[0,1] %[1,2] name[2,5] %[5,6] %[6,7] +/-[8,9] %[10,11] %[11,12] name[12,15] %[15,16] %[16,17] ([17,18] %[18,19] %[19,20] name[20,23] %[23,24] %[24,25] )[25,26] ;[26,27] end=27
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
