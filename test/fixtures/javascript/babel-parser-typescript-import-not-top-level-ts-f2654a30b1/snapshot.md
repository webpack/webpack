## tokenizes: tokens

```
name[0,7] name[8,14] string[15,18|16,17]="m" {[19,20] import[25,31] *[32,33] name[34,36] name[37,38] name[39,43] string[44,47|45,46]="a" ;[47,48] }[49,50] end=51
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
