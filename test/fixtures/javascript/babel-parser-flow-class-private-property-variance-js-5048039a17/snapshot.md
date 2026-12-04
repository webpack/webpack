## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] +/-[12,13] privateId[13,17|14,17]="foo" ;[17,18] +/-[21,22] privateId[22,26|23,26]="bar" ;[26,27] }[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:2)
```
