## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,20] )[20,21] {[22,23] name[24,29] name[30,37] ;[37,38] }[39,40] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[24,29]:await-not-in-async-context warning[24,29]:unexpected-reserved-word error[30,37]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:24)
```
