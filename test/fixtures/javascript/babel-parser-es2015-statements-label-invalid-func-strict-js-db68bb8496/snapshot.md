## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] string[16,28|17,27]="use strict" ;[28,29] name[30,33] :[33,34] function[35,43] name[44,47] ([47,48] )[48,49] {[50,51] }[51,52] }[52,53] end=54
```

## parses: tree

```
undefined
```

## parses: errors

```
error[35,43]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:35)
```
