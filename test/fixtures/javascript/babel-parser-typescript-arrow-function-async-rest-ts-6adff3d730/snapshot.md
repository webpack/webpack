## tokenizes: tokens

```
name[0,5] ([6,7] ...[7,10] name[10,14] :[14,15] name[16,19] [[19,20] ][20,21] )[21,22] :[23,24] name[25,28] =>[29,31] {[32,33] }[33,34] end=35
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
