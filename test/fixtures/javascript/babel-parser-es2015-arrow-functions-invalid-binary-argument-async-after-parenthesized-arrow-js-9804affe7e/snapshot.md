## tokenizes: tokens

```
name[0,1] +/-[2,3] ([4,5] ([5,6] )[6,7] =>[8,10] {[11,12] }[12,13] )[13,14] +/-[15,16] name[17,22] name[23,24] =>[25,27] name[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,24]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:23)
```
