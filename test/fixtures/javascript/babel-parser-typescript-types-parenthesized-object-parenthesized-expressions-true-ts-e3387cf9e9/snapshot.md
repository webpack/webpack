## tokenizes: tokens

```
name[0,4] name[5,6] =[7,8] ([9,10] {[10,11] name[12,17] :[17,18] `[19,20] template[20,20] ${[20,22] name[22,28] }[28,29] template[29,29] `[29,30] }[31,32] )[32,33] ;[33,34] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
