## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] class[11,16] name[17,22] {[23,24] }[24,25] )[25,26] =>[27,29] {[30,31] }[31,32] ;[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[17,22]:await-not-in-async-context warning[17,22]:unexpected-reserved-word warning[17,22]:strict-eval-arguments-binding error[17,22]:await-binding-identifier
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:17)
```
