## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,10] .[10,11] name[11,12] </>/<=/>=[12,13] name[13,14] </>/<=/>=[14,15] ([15,16] )[16,17] ;[17,18] end=19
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
