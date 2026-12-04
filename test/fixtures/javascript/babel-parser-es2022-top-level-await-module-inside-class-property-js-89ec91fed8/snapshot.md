## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[15,16] name[19,20] =[21,22] name[23,28] num[29,30] ;[30,31] }[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[23,28]:await-not-in-async-context warning[23,28]:unexpected-reserved-word error[29,30]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (2:6)
```
