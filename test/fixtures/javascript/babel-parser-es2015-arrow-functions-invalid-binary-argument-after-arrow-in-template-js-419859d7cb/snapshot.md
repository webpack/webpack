## tokenizes: tokens

```
name[0,1] +/-[2,3] `[4,5] template[5,5] ${[5,7] ([7,8] )[8,9] =>[10,12] {[13,14] }[14,15] }[15,16] template[16,16] `[16,17] +/-[18,19] name[20,21] =>[22,24] name[25,26] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[22,24]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:22)
```
