## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] ([19,20] name[20,21] ,[21,22] name[23,24] ,[24,25] name[26,31] )[31,32] =>[33,35] {[36,37] }[37,38] ;[38,39] }[40,41] end=41
```

## parses: tree

```
undefined
```

## parses: errors

```
error[26,31]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (2:9)
```
