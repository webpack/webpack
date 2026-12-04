## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,17] if[18,20] ([21,22] name[22,23] )[23,24] {[25,26] }[26,27] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,20]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'if' (3:0)
```
