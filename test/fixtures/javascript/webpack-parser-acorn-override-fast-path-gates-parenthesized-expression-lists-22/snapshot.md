## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] return[21,27] ([28,29] name[29,34] =[35,36] name[37,42] num[43,44] )[44,45] =>[46,48] name[49,54] ;[54,55] }[56,57] end=57
```

## parses: tree

```
undefined
```

## parses: errors

```
error[37,42]:await-expression-formal-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Await expression cannot be a default value (1:37)
```
