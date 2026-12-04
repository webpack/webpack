## tokenizes: tokens

```
comment[0,7|2,7|0,2]// name[8,12] name[13,14] =[15,16] {[17,18] name[18,19] :[19,20] name[21,27] ,[27,28] ...[29,32] ,[32,33] ...[34,37] name[37,38] }[38,39] ;[39,40] end=41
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
