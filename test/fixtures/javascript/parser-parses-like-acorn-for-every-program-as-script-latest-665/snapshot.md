## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,31]="await" =[32,33] num[34,35] }[36,37] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[21,31]:await-binding-identifier warning[21,31]:unexpected-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (1:21)
```
