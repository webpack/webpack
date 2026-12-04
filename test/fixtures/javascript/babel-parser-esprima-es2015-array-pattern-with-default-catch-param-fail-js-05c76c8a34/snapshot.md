## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] [[15,16] name[16,17] ][17,18] =[19,20] [[21,22] ][22,23] )[23,24] {[25,26] }[27,28] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,20]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:19)
```
