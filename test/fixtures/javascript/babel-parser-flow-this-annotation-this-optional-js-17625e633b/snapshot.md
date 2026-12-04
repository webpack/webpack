## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] this[13,17] ?[17,18] :[19,20] name[21,27] )[27,28] {[29,30] }[30,31] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,17]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'this' (1:13)
```
