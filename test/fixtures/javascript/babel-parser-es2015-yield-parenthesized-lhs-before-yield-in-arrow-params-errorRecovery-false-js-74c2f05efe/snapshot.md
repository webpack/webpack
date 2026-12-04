## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] ([16,17] [[17,18] ([18,19] name[19,20] )[20,21] ][21,22] =[23,24] num[25,26] ,[26,27] name[28,29] =[30,31] name[32,37] )[37,38] =>[39,41] {[42,43] }[43,44] }[45,46] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[18,19]:invalid-parenthesized-assignment error[32,37]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:18)
```
