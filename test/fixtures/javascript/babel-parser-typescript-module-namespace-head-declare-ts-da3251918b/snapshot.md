## tokenizes: tokens

```
name[0,7] name[8,17] name[18,19] .[19,20] name[20,21] {[22,23] }[23,24] name[25,32] name[33,39] string[40,43|41,42]="m" {[44,45] }[45,46] name[47,54] name[55,61] {[62,63] }[63,64] end=65
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
