## tokenizes: tokens

```
comment[0,8|2,8|0,2]// ([10,11] {[11,12] name[17,28] ([28,29] this[29,33] :[33,34] name[35,41] )[41,42] {[42,43] }[43,44] }[45,46] )[46,47] end=48
```

## parses: tree

```
undefined
```

## parses: errors

```
error[29,33]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'this' (4:16)
```
