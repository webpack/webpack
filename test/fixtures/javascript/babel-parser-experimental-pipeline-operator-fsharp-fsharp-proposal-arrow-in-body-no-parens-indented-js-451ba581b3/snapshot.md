## tokenizes: tokens

```
name[0,1] =>[2,4] name[5,6] |[9,10] </>/<=/>=[10,11] name[12,13] =>[14,16] name[17,18] +/-[19,20] num[21,22] |[25,26] </>/<=/>=[26,27] name[28,29] =>[30,32] name[33,34] *[35,36] num[37,38] end=39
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
throws: Unexpected token (2:3)
```
