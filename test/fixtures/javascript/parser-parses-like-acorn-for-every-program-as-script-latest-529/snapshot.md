## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] ([27,28] name[28,29] =[30,31] name[32,37] num[38,39] )[39,40] =>[41,43] name[44,45] }[46,47] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[32,37]:await-expression-formal-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Await expression cannot be a default value (1:32)
```
