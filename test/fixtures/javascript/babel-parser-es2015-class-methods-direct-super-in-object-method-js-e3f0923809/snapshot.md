## tokenizes: tokens

```
name[0,6] .[6,7] name[7,13] ([13,14] {[14,15] }[15,16] ,[16,17] {[18,19] name[22,25] :[25,26] {[27,28] name[33,36] :[36,37] function[38,46] ([46,47] )[47,48] {[48,49] return[56,62] super[63,68] .[68,69] name[69,72] ;[72,73] }[78,79] }[82,83] }[84,85] )[85,86] ;[86,87] end=88
```

## parses: tree

```
undefined
```

## parses: errors

```
error[63,68]:unexpected-super
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'super' keyword outside a method (4:13)
```
