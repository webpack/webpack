## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" ;[14,15] name[18,23] name[24,28] ([28,29] )[29,30] {[31,32] name[37,42] privateId[43,45|44,45]="x" in[46,48] this[49,53] }[56,57] }[58,59] end=60
```

## parses: tree

```
undefined
```

## parses: errors

```
error[43,45]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (4:10)
```
