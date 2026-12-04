## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] ([33,34] {[34,35] error[37,39]:strict-numeric-escape end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
error[37,39]:strict-numeric-escape
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Octal literal in strict mode (1:37)
```
