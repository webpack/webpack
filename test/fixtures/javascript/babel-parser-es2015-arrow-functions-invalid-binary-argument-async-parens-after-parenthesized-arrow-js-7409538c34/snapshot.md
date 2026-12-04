## tokenizes: tokens

```
name[0,1] +/-[2,3] ([4,5] ([5,6] )[6,7] =>[8,10] {[11,12] }[12,13] )[13,14] +/-[15,16] name[17,22] ([23,24] name[24,25] )[25,26] =>[27,29] name[30,31] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[27,29]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:27)
```
