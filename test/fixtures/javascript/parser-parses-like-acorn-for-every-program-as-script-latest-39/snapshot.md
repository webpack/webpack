## tokenizes: tokens

```
name[0,1] =[2,3] +/-[4,5] name[5,6] **[7,9] num[10,11] ;[11,12] name[13,14] =[15,16] ([17,18] +/-[18,19] name[19,20] )[20,21] **[22,24] num[25,26] ;[26,27] name[28,29] =[30,31] num[32,33] **[34,36] +/-[37,38] num[38,39] ;[39,40] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,9]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
