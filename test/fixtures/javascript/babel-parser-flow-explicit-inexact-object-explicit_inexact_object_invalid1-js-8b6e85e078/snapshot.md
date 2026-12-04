## tokenizes: tokens

```
comment[0,7|2,7|0,2]// name[8,12] name[13,14] =[15,16] {[17,18] name[18,19] :[19,20] name[21,27] ,[27,28] ...[29,32] ,[32,33] name[34,35] :[35,36] name[37,43] }[43,44] ;[44,45] end=46
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:5)
```
