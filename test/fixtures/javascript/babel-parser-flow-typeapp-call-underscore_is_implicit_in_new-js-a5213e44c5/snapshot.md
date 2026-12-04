## tokenizes: tokens

```
comment[0,7|2,7|0,2]// new[8,11] name[12,16] </>/<=/>=[16,17] name[17,18] </>/<=/>=[18,19] ([19,20] )[20,21] ;[21,22] end=23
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
throws: Unexpected token (2:12)
```
