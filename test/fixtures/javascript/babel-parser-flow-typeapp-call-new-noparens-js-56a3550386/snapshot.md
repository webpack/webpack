## tokenizes: tokens

```
comment[0,8|2,8|0,2]// new[9,12] name[13,14] </>/<=/>=[14,15] name[15,16] </>/<=/>=[16,17] ;[17,18] end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:8)
```
