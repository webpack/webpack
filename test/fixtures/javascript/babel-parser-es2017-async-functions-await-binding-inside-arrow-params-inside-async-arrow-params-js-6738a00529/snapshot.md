## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] ([11,12] {[12,13] name[14,19] }[20,21] )[21,22] =>[23,25] {[26,27] }[27,28] )[28,29] =>[30,32] {[33,34] }[34,35] ;[35,36] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[14,19]:await-not-in-async-context warning[14,19]:unexpected-reserved-word warning[14,19]:strict-eval-arguments-binding error[14,19]:await-binding-identifier
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:14)
```
