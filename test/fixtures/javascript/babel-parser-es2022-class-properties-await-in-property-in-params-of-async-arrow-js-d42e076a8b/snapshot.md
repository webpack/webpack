## tokenizes: tokens

```
name[0,5] ([5,6] name[7,8] =[9,10] class[11,16] {[17,18] name[19,20] =[21,22] name[23,28] }[29,30] )[30,31] =>[32,34] {[35,36] }[36,37] end=38
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[23,28]:await-not-in-async-context warning[23,28]:unexpected-reserved-word error[23,28]:await-binding-identifier
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:23)
```
