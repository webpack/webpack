## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] return[16,22] name[23,28] .[28,29] name[29,30] ;[30,31] }[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[28,29]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:28)
```
