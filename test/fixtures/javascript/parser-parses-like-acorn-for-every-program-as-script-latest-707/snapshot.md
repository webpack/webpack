## tokenizes: tokens

```
name[0,5] ([6,7] {[7,8] name[9,14] }[15,16] )[16,17] =>[18,20] num[21,22] ;[22,23] end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[9,14]:await-not-in-async-context warning[9,14]:unexpected-reserved-word error[9,14]:await-binding-identifier
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:9)
```
