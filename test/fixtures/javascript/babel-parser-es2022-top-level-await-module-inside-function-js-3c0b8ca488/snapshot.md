## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] name[18,23] num[24,25] ;[25,26] }[27,28] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[18,23]:await-not-in-async-context warning[18,23]:unexpected-reserved-word error[24,25]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (2:2)
```
