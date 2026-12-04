## tokenizes: tokens

```
comment[0,7|2,7|0,2]// name[8,16] .[16,17] name[17,23] ([23,24] )[24,25] </>/<=/>=[25,26] name[26,27] </>/<=/>=[27,28] ([28,29] )[29,30] ;[30,31] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[29,30]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:21)
```
