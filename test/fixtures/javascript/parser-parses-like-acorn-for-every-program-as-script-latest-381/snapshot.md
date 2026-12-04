## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] string[15,27|16,26]="use strict" ;[27,28] error[30,32]:strict-numeric-escape end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[30,32]:strict-numeric-escape
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Octal literal in strict mode (1:30)
```
