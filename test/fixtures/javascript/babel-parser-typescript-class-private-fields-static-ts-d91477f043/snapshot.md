## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] privateId[19,21|20,21]="x" ;[21,22] name[25,31] privateId[32,34|33,34]="y" :[34,35] name[36,42] ;[42,43] }[44,45] end=46
```

## parses: tree

```
undefined
```

## parses: errors

```
error[34,35]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:11)
```
