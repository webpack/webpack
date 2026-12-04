## tokenizes: tokens

```
name[0,7] name[8,14] string[15,20|16,19]="foo" {[21,22] name[23,30] export[31,37] {[38,39] name[39,40] ,[40,41] }[41,42] ;[42,43] }[44,45] var[46,49] name[50,51] ;[51,52] end=53
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
