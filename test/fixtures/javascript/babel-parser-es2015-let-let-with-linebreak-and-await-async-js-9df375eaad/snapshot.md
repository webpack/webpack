## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,26] name[29,34] num[35,36] ;[36,37] }[38,39] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[29,34]:await-binding-identifier warning[29,34]:unexpected-reserved-word warning[29,34]:strict-eval-arguments-binding error[35,36]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (3:2)
```
