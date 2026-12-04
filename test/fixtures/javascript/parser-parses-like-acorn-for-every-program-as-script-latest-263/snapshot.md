## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] if[14,16] ([17,18] name[18,19] )[19,20] function[21,29] name[30,31] ([31,32] )[32,33] {[34,35] }[35,36] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,29]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:21)
```
