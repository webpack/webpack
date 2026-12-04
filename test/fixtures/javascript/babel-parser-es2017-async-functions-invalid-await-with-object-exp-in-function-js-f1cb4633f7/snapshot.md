## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] name[19,24] {[25,26] name[27,30] }[31,32] ;[32,33] }[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[19,24]:await-not-in-async-context warning[19,24]:unexpected-reserved-word error[25,26]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (2:2)
```
