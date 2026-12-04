## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,19] privateId[20,22|21,22]="a" ;[22,23] }[24,25] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,22]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:10)
```
