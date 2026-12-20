## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] error[33,36]:strict-octal-literal end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[33,36]:strict-octal-literal
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:33)
```
