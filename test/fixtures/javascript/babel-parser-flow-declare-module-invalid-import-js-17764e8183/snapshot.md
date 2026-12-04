## tokenizes: tokens

```
name[0,7] name[8,14] string[15,18|16,17]="M" {[19,20] import[21,27] name[28,29] name[30,34] string[35,39|36,38]="TM" ;[39,40] }[41,42] end=43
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
