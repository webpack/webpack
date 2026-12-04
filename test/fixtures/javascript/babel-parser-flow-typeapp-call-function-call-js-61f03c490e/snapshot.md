## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,10] </>/<=/>=[10,11] name[11,12] </>/<=/>=[12,13] ([13,14] )[14,15] ;[15,16] end=17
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
