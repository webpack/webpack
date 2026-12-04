## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] {[6,7] name[8,13] name[14,15] }[16,17] end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[8,13]:await-not-in-async-context warning[8,13]:unexpected-reserved-word error[14,15]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:8)
```
