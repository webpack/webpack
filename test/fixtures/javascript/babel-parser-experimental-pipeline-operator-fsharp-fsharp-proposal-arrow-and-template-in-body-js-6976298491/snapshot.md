## tokenizes: tokens

```
name[0,1] =>[2,4] name[5,6] |[7,8] </>/<=/>=[8,9] name[10,11] =>[12,14] `[15,16] template[16,16] ${[16,18] name[18,19] |[20,21] </>/<=/>=[21,22] name[23,24] }[24,25] template[25,25] `[25,26] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,9]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
