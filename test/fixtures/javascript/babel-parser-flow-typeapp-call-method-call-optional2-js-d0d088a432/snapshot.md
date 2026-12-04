## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,10] .[10,11] name[11,12] ?.[12,14] </>/<=/>=[14,15] name[15,16] </>/<=/>=[16,17] ([17,18] name[18,19] )[19,20] ;[20,21] end=22
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,15]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:5)
```
