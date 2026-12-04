## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,16|15,16]="x" ;[16,17] name[20,31] ([31,32] )[32,33] {[34,35] delete[40,46] privateId[47,49|48,49]="x" ;[49,50] }[53,54] }[55,56] end=57
```

## parses: tree

```
undefined
```

## parses: errors

```
error[47,49]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (4:11)
```
