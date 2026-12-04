## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] privateId[19,21|20,21]="a" ;[21,22] }[23,24] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,21]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:9)
```
