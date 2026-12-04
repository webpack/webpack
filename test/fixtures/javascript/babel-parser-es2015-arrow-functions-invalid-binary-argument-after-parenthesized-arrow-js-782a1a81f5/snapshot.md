## tokenizes: tokens

```
name[0,1] +/-[2,3] ([4,5] ([5,6] )[6,7] =>[8,10] {[11,12] }[12,13] )[13,14] +/-[15,16] name[17,18] =>[19,21] name[22,23] end=24
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,21]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:19)
```
