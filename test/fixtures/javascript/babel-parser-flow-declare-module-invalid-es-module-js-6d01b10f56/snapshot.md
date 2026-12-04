## tokenizes: tokens

```
name[0,7] name[8,14] string[15,20|16,19]="foo" {[21,22] name[23,30] export[31,37] var[38,41] name[42,43] :[43,44] name[45,51] ;[51,52] name[53,60] name[61,67] .[67,68] name[68,75] :[75,76] name[77,83] ;[83,84] }[85,86] end=87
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
