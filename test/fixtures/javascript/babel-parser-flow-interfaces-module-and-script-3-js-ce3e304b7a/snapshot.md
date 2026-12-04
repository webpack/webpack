## tokenizes: tokens

```
name[0,9] name[10,11] </>/<=/>=[11,12] name[12,13] </>/<=/>=[13,14] extends[15,22] name[23,24] </>/<=/>=[24,25] name[25,26] </>/<=/>=[26,27] ,[27,28] name[29,30] </>/<=/>=[30,31] name[31,32] </>/<=/>=[32,33] {[34,35] }[35,36] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
