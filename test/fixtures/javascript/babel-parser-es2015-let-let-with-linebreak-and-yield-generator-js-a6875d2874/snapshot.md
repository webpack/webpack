## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[18,21] name[24,29] num[30,31] ;[31,32] }[33,34] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[24,29]:yield-binding-identifier warning[24,29]:unexpected-reserved-word warning[24,29]:strict-eval-arguments-binding error[30,31]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (3:2)
```
