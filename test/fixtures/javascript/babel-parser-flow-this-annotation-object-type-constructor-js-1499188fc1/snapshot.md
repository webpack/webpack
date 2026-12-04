## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[10,14] name[15,16] =[17,18] {[19,20] name[25,36] ([36,37] this[37,41] :[42,43] name[44,50] )[50,51] :[52,53] void[54,58] }[59,60] end=61
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:5)
```
