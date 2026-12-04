## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] name[27,28] ;[28,29] }[30,31] if[32,34] ([35,36] !/~[36,37] name[37,38] )[38,39] return[40,46] ;[46,47] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[40,46]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (2:8)
```
