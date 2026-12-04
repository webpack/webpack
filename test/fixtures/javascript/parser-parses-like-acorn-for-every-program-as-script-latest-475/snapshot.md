## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] name[21,26] name[27,28] =[29,30] name[31,32] ;[32,33] }[34,35] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,26]:unexpected-using-declaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Using declaration cannot appear in the top level when source type is `script` or in the bare case statement (1:21)
```
