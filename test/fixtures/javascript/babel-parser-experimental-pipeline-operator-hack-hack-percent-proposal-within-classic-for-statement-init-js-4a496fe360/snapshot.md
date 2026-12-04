## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] =[11,12] num[13,14] |[15,16] </>/<=/>=[16,17] %[18,19] ;[19,20] name[21,22] </>/<=/>=[23,25] num[26,28] ;[28,29] name[30,31] ++/--[31,33] )[33,34] name[37,40] =[41,42] name[43,46] +/-[47,48] name[49,50] ;[50,51] end=52
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:16)
```
