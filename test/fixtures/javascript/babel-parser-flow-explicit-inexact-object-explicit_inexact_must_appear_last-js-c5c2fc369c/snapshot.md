## tokenizes: tokens

```
comment[0,7|2,7|0,2]// name[8,12] name[13,14] =[15,16] {[17,18] ...[18,21] ,[21,22] name[23,26] :[26,27] name[28,34] }[34,35] ;[35,36] end=37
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
