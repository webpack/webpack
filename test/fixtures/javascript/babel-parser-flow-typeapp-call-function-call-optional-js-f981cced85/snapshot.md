## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,10] ?.[10,12] </>/<=/>=[12,13] name[13,14] </>/<=/>=[14,15] ([15,16] name[16,17] )[17,18] ;[18,19] end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:3)
```
