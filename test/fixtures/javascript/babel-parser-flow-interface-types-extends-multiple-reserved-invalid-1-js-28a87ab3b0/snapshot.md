## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,18] name[19,20] extends[21,28] name[29,30] ,[30,31] name[32,36] {[37,38] }[38,39] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[9,18]:unexpected-reserved-word error[19,20]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (2:0)
```
