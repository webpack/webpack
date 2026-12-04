## tokenizes: tokens

```
name[0,1] =>[2,4] name[5,6] |[7,8] </>/<=/>=[8,9] name[10,11] =>[12,14] class[15,20] {[21,22] name[23,24] =[25,26] name[27,28] |[29,30] </>/<=/>=[30,31] name[32,33] }[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,9]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
