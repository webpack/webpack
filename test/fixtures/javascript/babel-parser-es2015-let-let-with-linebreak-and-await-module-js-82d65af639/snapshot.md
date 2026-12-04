## tokenizes: tokens

```
name[0,3] name[4,9] num[10,11] ;[11,12] end=13
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[4,9]:await-not-in-async-context warning[4,9]:unexpected-reserved-word warning[4,9]:strict-eval-arguments-binding error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (2:0)
```
