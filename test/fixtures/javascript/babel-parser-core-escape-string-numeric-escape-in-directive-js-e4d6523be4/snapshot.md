## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] function[33,41] name[42,47] ([47,48] )[48,49] {[50,51] error[68,70]:strict-numeric-escape end=68
```

## parses: tree

```
undefined
```

## parses: errors

```
error[68,70]:strict-numeric-escape
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Octal literal in strict mode (1:68)
```
