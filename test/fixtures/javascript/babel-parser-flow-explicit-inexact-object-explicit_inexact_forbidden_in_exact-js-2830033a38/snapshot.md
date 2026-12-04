## tokenizes: tokens

```
comment[0,7|2,7|0,2]// name[8,12] name[13,14] =[15,16] {[17,18] |[18,19] name[20,23] :[23,24] name[25,31] ,[31,32] ...[33,36] |[37,38] }[38,39] end=40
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
