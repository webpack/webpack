## tokenizes: tokens

```
name[0,7] name[8,14] string[15,20|16,19]="foo" {[21,22] name[23,30] export[31,37] *[38,39] name[40,44] string[45,50|46,49]="bar" ;[50,51] }[52,53] end=54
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
