## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] ([19,20] name[20,21] =[22,23] name[24,29] name[30,32] )[32,33] =>[34,36] {[37,38] }[38,39] ;[39,40] }[41,42] end=42
```

## parses: tree

```
undefined
```

## parses: errors

```
error[24,29]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (2:7)
```
