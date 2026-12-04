## tokenizes: tokens

```
name[0,5] function[6,14] *[14,15] name[16,17] ([17,18] )[18,19] {[20,21] name[22,27] ([28,29] name[29,30] =[31,32] name[33,38] ,[38,39] name[40,41] =[42,43] name[44,49] num[50,51] )[51,52] =>[53,55] num[56,57] }[58,59] end=59
```

## parses: tree

```
undefined
```

## parses: errors

```
error[33,38]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (1:33)
```
