## tokenizes: tokens

```
name[0,5] function[6,14] name[15,17] ([17,18] name[18,19] =[20,21] name[22,27] num[28,29] )[29,30] {[31,32] }[32,33] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[22,27]:await-expression-formal-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Await expression cannot be a default value (1:22)
```
