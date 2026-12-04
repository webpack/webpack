## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] name[6,11] num[12,13] ;[13,14] end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[6,11]:await-not-in-async-context warning[6,11]:unexpected-reserved-word error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:6)
```
