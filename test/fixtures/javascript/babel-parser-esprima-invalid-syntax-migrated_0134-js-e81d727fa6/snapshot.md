## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] num[14,16] )[16,17] {[18,19] }[19,20] end=21
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,16]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:14)
```
