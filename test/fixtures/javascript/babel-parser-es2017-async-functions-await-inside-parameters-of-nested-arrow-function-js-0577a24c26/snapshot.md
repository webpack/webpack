## tokenizes: tokens

```
name[0,5] function[6,14] name[15,17] ([17,18] )[18,19] {[20,21] ([24,25] name[25,26] =[27,28] name[29,34] num[35,36] )[36,37] =>[38,40] {[41,42] }[42,43] ;[43,44] }[45,46] end=46
```

## parses: tree

```
undefined
```

## parses: errors

```
error[29,34]:await-expression-formal-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Await expression cannot be a default value (2:7)
```
