## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] void[11,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] }[33,34] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,15]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'void' (1:11)
```
