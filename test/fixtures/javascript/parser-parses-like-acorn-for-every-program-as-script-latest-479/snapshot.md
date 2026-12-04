## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] for[15,18] ([19,20] name[20,25] name[26,31] name[32,33] name[34,36] name[37,38] )[38,39] {[40,41] }[41,42] }[43,44] end=44
```

## parses: tree

```
undefined
```

## parses: errors

```
error[26,31]:await-using-not-in-async-context
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Await using cannot appear outside of async function (1:26)
```
