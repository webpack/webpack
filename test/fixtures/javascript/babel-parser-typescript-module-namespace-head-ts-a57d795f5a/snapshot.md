## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] }[13,14] name[15,24] name[25,26] .[26,27] name[27,28] .[28,29] name[29,30] {[31,32] }[32,33] name[34,40] string[41,44|42,43]="m" {[45,46] }[46,47] name[48,54] string[55,58|56,57]="n" {[59,60] }[60,61] end=62
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
