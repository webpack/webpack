## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[17,23] name[24,29] num[30,31] }[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[24,29]:await-not-in-async-context warning[24,29]:unexpected-reserved-word error[30,31]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (2:9)
```
