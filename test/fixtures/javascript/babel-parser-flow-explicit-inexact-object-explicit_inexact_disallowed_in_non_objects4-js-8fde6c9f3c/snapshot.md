## tokenizes: tokens

```
comment[0,7|2,7|0,2]// name[8,15] class[16,21] name[22,23] {[24,25] name[28,31] :[31,32] name[33,39] ;[39,40] ...[43,46] ;[46,47] name[50,53] :[53,54] name[55,61] ;[61,62] }[63,64] end=65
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
