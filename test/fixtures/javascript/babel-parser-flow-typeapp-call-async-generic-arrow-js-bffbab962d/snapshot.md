## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,14] </>/<=/>=[15,16] name[16,17] </>/<=/>=[17,18] ([18,19] )[19,20] =>[21,23] {[24,25] }[25,26] ;[26,27] name[28,33] </>/<=/>=[34,35] name[35,36] </>/<=/>=[36,37] ([37,38] )[38,39] :[39,40] name[41,42] =>[43,45] {[46,47] }[47,48] end=49
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,20]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:10)
```
