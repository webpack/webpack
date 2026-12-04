## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] *[22,23] name[24,25] ([25,26] )[26,27] {[28,29] for[32,35] ([36,37] var[37,40] name[41,42] =[43,44] name[45,50] in[51,53] name[54,55] )[55,56] ;[56,57] }[58,59] end=60
```

## parses: tree

```
undefined
```

## parses: errors

```
error[37,40]:for-in-of-loop-initializer
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: for-in loop variable declaration may not have an initializer (3:7)
```
