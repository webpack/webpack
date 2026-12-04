## tokenizes: tokens

```
name[0,7] name[8,14] string[15,18|16,17]="m" {[19,20] class[23,28] name[29,30] {[31,32] name[37,42] =[43,44] string[45,52|46,51]="field" ;[52,53] }[56,57] }[58,59] end=60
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
