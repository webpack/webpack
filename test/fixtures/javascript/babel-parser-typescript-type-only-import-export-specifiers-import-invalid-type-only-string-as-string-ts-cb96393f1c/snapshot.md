## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] string[14,17|15,16]="a" name[18,20] string[21,24|22,23]="b" }[25,26] name[27,31] string[32,35|33,34]="m" ;[35,36] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:14)
```
