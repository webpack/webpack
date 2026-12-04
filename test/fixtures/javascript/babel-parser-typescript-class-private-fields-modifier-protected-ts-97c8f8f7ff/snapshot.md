## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,21] privateId[22,24|23,24]="a" ;[24,25] }[26,27] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[22,24]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:12)
```
