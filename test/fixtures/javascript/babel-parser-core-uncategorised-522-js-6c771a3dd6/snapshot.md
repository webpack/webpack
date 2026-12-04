## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[13,21] name[22,25] ([25,26] )[26,27] {[27,28] string[28,40|29,39]="use strict" ;[40,41] }[41,42] function[42,50] name[51,54] ([54,55] )[55,56] {[56,57] var[57,60] name[61,62] =[63,64] error[65,68]:invalid-or-missing-exponent end=65
```

## parses: tree

```
undefined
```

## parses: errors

```
error[65,68]:invalid-or-missing-exponent
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid number (1:65)
```
