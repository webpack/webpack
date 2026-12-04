## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,10] <</>>/>>>[10,12] name[12,13] </>/<=/>=[13,14] ([14,15] name[15,16] :[16,17] name[18,19] )[19,20] =>[21,23] void[24,28] </>/<=/>=[28,29] ([29,30] )[30,31] ;[31,32] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:7)
```
