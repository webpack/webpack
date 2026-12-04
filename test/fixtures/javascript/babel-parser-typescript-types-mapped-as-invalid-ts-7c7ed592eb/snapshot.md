## tokenizes: tokens

```
name[0,4] name[5,8] </>/<=/>=[8,9] name[9,10] </>/<=/>=[10,11] =[12,13] {[14,15] [[16,17] name[17,18] in[19,21] name[22,27] name[28,29] name[30,32] ][32,33] :[33,34] name[35,36] [[36,37] name[37,38] ][38,39] }[40,41] ;[41,42] end=43
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
