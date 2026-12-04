## tokenizes: tokens

```
function[0,8] name[9,10] </>/<=/>=[10,11] name[12,13] comment[13,20|15,18|13,15]/* ,[20,21] comment[22,29|24,27|22,24]/* </>/<=/>=[30,31] ([31,32] name[32,33] :[33,34] name[35,36] )[36,37] {[38,39] }[39,40] end=41
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
