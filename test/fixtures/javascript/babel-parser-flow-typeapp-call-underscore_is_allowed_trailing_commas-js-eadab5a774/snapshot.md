## tokenizes: tokens

```
comment[0,7|2,7|0,2]// name[8,12] </>/<=/>=[12,13] name[16,17] ,[17,18] name[21,22] ,[22,23] name[26,32] ,[32,33] name[36,37] ,[37,38] name[41,42] ,[42,43] </>/<=/>=[44,45] ([45,46] )[46,47] ;[47,48] end=49
```

## parses: tree

```
undefined
```

## parses: errors

```
error[44,45]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (8:0)
```
