## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] ([19,20] name[20,25] name[26,28] )[28,29] =>[30,32] {[33,34] }[34,35] ;[35,36] }[37,38] end=38
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,25]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (2:3)
```
