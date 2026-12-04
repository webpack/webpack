## tokenizes: tokens

```
([0,1] name[1,2] )[2,3] =>[4,6] name[7,8] |[9,10] </>/<=/>=[10,11] ([12,13] name[13,14] )[14,15] =>[16,18] name[19,20] +/-[21,22] num[23,24] |[25,26] </>/<=/>=[26,27] ([28,29] name[29,30] )[30,31] =>[32,34] name[35,36] *[37,38] num[39,40] end=41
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
