## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[16,26]="yield" num[27,28] }[29,30] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[16,26]:yield-binding-identifier warning[16,26]:unexpected-reserved-word error[27,28]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (1:16)
```
