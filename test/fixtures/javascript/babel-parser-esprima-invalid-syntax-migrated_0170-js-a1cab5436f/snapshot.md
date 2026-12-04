## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([13,14] )[14,15] {[16,17] }[17,18] end=19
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
