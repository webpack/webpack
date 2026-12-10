## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] string[15,18|16,17]="a" ;[18,19] string[20,32|21,31]="use strict" ;[32,33] error[34,37]:strict-octal-literal end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[34,37]:strict-octal-literal
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:34)
```
