## tokenizes: tokens

```
name[0,5] function[6,14] name[15,17] ([17,18] )[18,19] {[20,21] name[24,29] ([30,31] name[31,32] =[33,34] name[35,40] ([40,41] name[41,42] =[43,44] name[45,50] num[51,52] )[52,53] )[53,54] =>[55,57] {[58,59] }[59,60] ;[60,61] }[62,63] end=63
```

## parses: tree

```
undefined
```

## parses: errors

```
error[45,50]:await-expression-formal-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Await expression cannot be a default value (2:23)
```
