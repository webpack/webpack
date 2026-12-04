## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] %[14,15] %[15,16] name[16,21] %[21,22] %[22,23] )[23,24] %[25,26] %[26,27] name[27,32] %[32,33] %[33,34] end=35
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
throws: Unexpected token (1:14)
```
