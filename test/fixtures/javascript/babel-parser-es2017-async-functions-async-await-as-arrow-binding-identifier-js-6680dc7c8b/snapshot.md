## tokenizes: tokens

```
name[0,5] name[6,11] =>[12,14] {[15,16] }[16,17] end=18
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[6,11]:await-not-in-async-context warning[6,11]:unexpected-reserved-word error[6,11]:await-binding-identifier
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:6)
```
