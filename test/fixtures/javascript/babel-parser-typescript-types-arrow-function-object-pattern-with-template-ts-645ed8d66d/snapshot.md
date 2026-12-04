## tokenizes: tokens

```
name[0,4] name[5,6] =[7,8] ([9,10] {[10,11] name[12,13] =[14,15] `[16,17] template[17,17] ${[17,19] num[19,20] }[20,21] template[21,21] `[21,22] }[23,24] )[24,25] =>[26,28] {[29,30] }[30,31] end=32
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
