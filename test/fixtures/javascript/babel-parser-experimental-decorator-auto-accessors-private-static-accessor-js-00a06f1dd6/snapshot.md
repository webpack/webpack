## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] name[21,29] privateId[30,34|31,34]="bar" ;[34,35] }[36,37] end=38
```

## parses: tree

```
undefined
```

## parses: errors

```
error[30,34]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:18)
```
