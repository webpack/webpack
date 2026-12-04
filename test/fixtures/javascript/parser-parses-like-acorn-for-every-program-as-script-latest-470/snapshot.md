## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,20] name[21,26] name[27,28] =[29,30] name[31,32] ;[32,33] }[34,35] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,20]:await-using-not-in-async-context
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Await using cannot appear outside of async function (1:15)
```
