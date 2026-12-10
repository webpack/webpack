## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] for[14,17] ([18,19] var[19,22] name[23,24] =[25,26] num[27,28] in[29,31] name[32,33] )[33,34] {[35,36] }[36,37] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,22]:for-in-of-loop-initializer
```

## prints {"mode":"beautify"}: code

```
throws: for-in loop variable declaration may not have an initializer (1:19)
```
