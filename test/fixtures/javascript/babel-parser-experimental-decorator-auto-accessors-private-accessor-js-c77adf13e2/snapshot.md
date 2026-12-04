## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,22] privateId[23,27|24,27]="bar" ;[27,28] }[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,27]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:11)
```
