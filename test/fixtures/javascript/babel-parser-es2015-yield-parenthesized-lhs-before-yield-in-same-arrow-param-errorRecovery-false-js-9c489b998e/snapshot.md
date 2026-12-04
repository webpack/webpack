## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] ([16,17] [[17,18] ([18,19] name[19,20] )[20,21] ][21,22] =[23,24] name[25,30] )[30,31] =>[32,34] {[35,36] }[36,37] }[38,39] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[18,19]:invalid-parenthesized-assignment error[25,30]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:18)
```
