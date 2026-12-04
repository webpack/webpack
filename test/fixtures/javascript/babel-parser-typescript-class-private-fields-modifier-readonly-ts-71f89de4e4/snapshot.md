## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,20] privateId[21,23|22,23]="a" ;[23,24] name[27,35] privateId[36,38|37,38]="b" :[38,39] name[40,46] ;[46,47] }[48,49] end=50
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,23]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:11)
```
