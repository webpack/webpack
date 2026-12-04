## tokenizes: tokens

```
name[0,7] name[8,14] string[15,18|16,17]="m" {[19,20] name[25,31] {[32,33] var[42,45] name[46,47] :[47,48] name[49,55] ;[55,56] }[61,62] }[63,64] end=65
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
