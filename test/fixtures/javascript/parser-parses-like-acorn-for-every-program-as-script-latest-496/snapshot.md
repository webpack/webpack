## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] name[27,32] =[33,34] num[35,36] ;[36,37] }[38,39] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,26]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:21)
```
