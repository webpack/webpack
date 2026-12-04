## tokenizes: tokens

```
name[0,7] name[8,14] string[15,20|16,19]="foo" {[21,22] name[23,30] export[31,37] class[38,43] name[44,47] {[48,49] name[50,54] ([54,55] name[55,57] :[57,58] name[59,65] )[65,66] :[66,67] void[68,72] ;[72,73] }[74,75] }[76,77] end=78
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
