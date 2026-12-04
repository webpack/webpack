## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] name[19,24] =>[25,27] {[28,29] }[29,30] ;[30,31] }[32,33] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,27]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:8)
```
