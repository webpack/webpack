## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] name[8,13] do[14,16] {[17,18] name[21,24] name[25,28] =[29,30] name[31,32] ([32,33] )[33,34] ;[34,35] name[38,41] *[42,43] name[44,47] +/-[48,49] num[50,51] }[52,53] ;[53,54] end=55
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:14)
```
