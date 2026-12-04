## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] ([21,22] {[22,23] name[24,29] }[30,31] =[32,33] name[34,35] )[35,36] ;[36,37] }[38,39] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[24,29]:await-binding-identifier warning[24,29]:unexpected-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (1:24)
```
