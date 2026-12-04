## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,31]="await" num[32,33] }[34,35] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[21,31]:await-binding-identifier warning[21,31]:unexpected-reserved-word error[32,33]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (1:21)
```
