## tokenizes: tokens

```
comment[0,7|2,7|0,2]// name[8,15] class[16,21] name[22,23] {[24,25] ...[28,31] ;[31,32] name[35,38] :[38,39] name[40,46] ;[46,47] }[48,49] end=50
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,21]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:8)
```
