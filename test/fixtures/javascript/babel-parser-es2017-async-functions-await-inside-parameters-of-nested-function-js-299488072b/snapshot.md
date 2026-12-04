## tokenizes: tokens

```
name[0,5] function[6,14] name[15,18] ([18,19] )[19,20] {[21,22] function[25,33] name[34,37] ([37,38] name[38,39] =[40,41] name[42,47] num[48,49] )[49,50] {[51,52] }[52,53] }[54,55] end=55
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[42,47]:await-not-in-async-context warning[42,47]:unexpected-reserved-word error[48,49]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (2:19)
```
