## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] for[14,17] ([18,19] var[19,22] name[23,24] =[25,26] num[27,28] in[29,31] {[32,33] }[33,34] )[34,35] ;[35,36] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,22]:for-in-of-loop-initializer
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: for-in loop variable declaration may not have an initializer (2:5)
```
