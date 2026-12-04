## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[14,25] ([25,26] name[26,32] [[33,34] ][34,35] )[35,36] {[37,38] }[38,39] }[40,41] class[42,47] name[48,49] {[50,51] name[56,67] ([67,68] name[68,74] {[75,76] }[76,77] )[77,78] {[79,80] }[80,81] }[82,83] end=84
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[26,32]:unexpected-reserved-word error[33,34]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'public' is reserved (2:16)
```
