## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] comment[14,71|16,71|14,16]// name[72,73] ?[74,75] ([76,77] name[77,81] )[81,82] :[82,83] name[84,85] =>[86,88] name[89,90] :[91,92] name[93,94] ;[94,95] end=96
```

## parses: tree

```
undefined
```

## parses: errors

```
error[91,92]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:19)
```
