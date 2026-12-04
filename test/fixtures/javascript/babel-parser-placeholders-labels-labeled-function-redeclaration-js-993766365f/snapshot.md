## tokenizes: tokens

```
%[0,1] %[1,2] name[2,3] %[3,4] %[4,5] :[5,6] function[7,15] name[16,17] ([17,18] )[18,19] {[20,21] }[21,22] name[23,26] name[27,28] ;[28,29] {[30,31] %[32,33] %[33,34] name[34,35] %[35,36] %[36,37] :[37,38] function[39,47] name[48,49] ([49,50] )[50,51] {[52,53] }[53,54] name[55,58] name[59,60] ;[60,61] }[62,63] end=64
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
