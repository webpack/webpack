## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,21] ([21,22] )[22,23] {[24,25] super[26,31] .[31,32] privateId[32,34|33,34]="a" }[35,36] }[37,38] end=38
```

## parses: tree

```
undefined
```

## parses: errors

```
error[32,34]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:32)
```
