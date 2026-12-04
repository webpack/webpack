## tokenizes: tokens

```
comment[0,8|2,8|0,2]// new[9,12] name[13,14] <</>>/>>>[14,16] name[16,17] </>/<=/>=[17,18] ([18,19] name[19,20] :[20,21] name[22,23] )[23,24] =>[25,27] void[28,32] </>/<=/>=[32,33] ([33,34] )[34,35] ;[35,36] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,21]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:11)
```
