## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,18|13,18]="prop1" :[18,19] name[20,26] ;[26,27] privateId[30,36|31,36]="prop2" :[36,37] name[38,44] ;[44,45] }[46,47] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,19]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:8)
```
