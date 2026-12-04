## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] class[15,20] name[21,22] {[23,24] name[24,35] ([35,36] )[36,37] {[38,39] super[40,45] ([45,46] )[46,47] }[48,49] }[49,50] )[50,51] end=51
```

## parses: tree

```
undefined
```

## parses: errors

```
error[40,45]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (1:40)
```
