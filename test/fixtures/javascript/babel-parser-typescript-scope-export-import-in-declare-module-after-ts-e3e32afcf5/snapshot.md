## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] ;[12,13] name[14,21] name[22,28] string[29,32|30,31]="m" {[33,34] import[37,43] {[44,45] name[46,47] }[48,49] name[50,54] string[55,58|56,57]="x" ;[58,59] }[60,61] end=62
```

## parses: tree

```
undefined
```

## parses: errors

```
error[22,28]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:8)
```
